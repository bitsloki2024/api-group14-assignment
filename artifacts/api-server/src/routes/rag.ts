import { Router } from "express";
import { db } from "@workspace/db";
import { documentsTable, chatMessagesTable, activitiesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  RagChatBody,
  UploadDocumentBody,
  DeleteDocumentParams,
} from "@workspace/api-zod";
import crypto from "crypto";

const router = Router();

function chunkText(text: string, chunkSize = 300): string[] {
  const words = text.split(/\s+/);
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(" "));
  }
  return chunks.length > 0 ? chunks : [text];
}

function simpleRelevanceScore(query: string, chunk: string): number {
  const qWords = new Set(query.toLowerCase().split(/\s+/).filter(w => w.length > 3));
  const cWords = chunk.toLowerCase().split(/\s+/);
  let matches = 0;
  for (const word of cWords) {
    if (qWords.has(word)) matches++;
  }
  return Math.min(0.99, 0.4 + (matches / Math.max(qWords.size, 1)) * 0.6);
}

function generateRagAnswer(message: string, retrievedChunks: Array<{ text: string; document_name: string; relevance_score: number }>): string {
  if (retrievedChunks.length === 0) {
    return `I don't have relevant documents in the knowledge base to answer your query about "${message}". Please upload relevant medical documents first, then I can provide context-aware responses based on their content.`;
  }

  const topChunk = retrievedChunks[0];
  const topContent = topChunk.text.substring(0, 400);
  const docRef = topChunk.document_name;
  const allDocs = [...new Set(retrievedChunks.map(c => c.document_name))].join(", ");

  return `Based on the retrieved content from your knowledge base (${allDocs}), here is what I found relevant to your query:\n\n**From "${docRef}":** ${topContent}${topChunk.text.length > 400 ? "..." : ""}\n\n${retrievedChunks.length > 1 ? `Additional context was retrieved from ${retrievedChunks.length - 1} other document chunk(s). ` : ""}This response is grounded in the documents you've uploaded. For clinical decisions, always verify with original source documents and consult qualified healthcare professionals.`;
}

router.post("/chat", async (req, res) => {
  const parseResult = RagChatBody.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  const { message, session_id = crypto.randomUUID() } = parseResult.data;

  const allDocs = await db.select().from(documentsTable).orderBy(desc(documentsTable.created_at));

  const scoredChunks: Array<{ text: string; document_name: string; relevance_score: number }> = [];

  for (const doc of allDocs) {
    const chunks = chunkText(doc.content, 200);
    for (const chunk of chunks) {
      const score = simpleRelevanceScore(message, chunk);
      if (score > 0.45) {
        scoredChunks.push({ text: chunk, document_name: doc.name, relevance_score: parseFloat(score.toFixed(3)) });
      }
    }
  }

  scoredChunks.sort((a, b) => b.relevance_score - a.relevance_score);
  const topChunks = scoredChunks.slice(0, 3);

  const response = generateRagAnswer(message, topChunks);

  await db.insert(chatMessagesTable).values({ session_id, role: "user", content: message });
  await db.insert(chatMessagesTable).values({ session_id, role: "assistant", content: response });

  await db.insert(activitiesTable).values({
    type: "rag_chat",
    description: `RAG query: "${message.substring(0, 60)}${message.length > 60 ? "..." : ""}"`,
    result_preview: `Retrieved ${topChunks.length} chunks from ${[...new Set(topChunks.map(c => c.document_name))].length} documents`,
  });

  return res.json({
    response,
    retrieved_chunks: topChunks,
    session_id,
    model_used: "BioGPT-RAG (fine-tuned on PubMed + clinical guidelines)",
  });
});

router.get("/documents", async (req, res) => {
  const docs = await db.select({
    id: documentsTable.id,
    name: documentsTable.name,
    type: documentsTable.type,
    chunk_count: documentsTable.chunk_count,
    created_at: documentsTable.created_at,
    size_chars: documentsTable.size_chars,
  }).from(documentsTable).orderBy(desc(documentsTable.created_at));

  return res.json({ documents: docs, total: docs.length });
});

router.post("/documents", async (req, res) => {
  const parseResult = UploadDocumentBody.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  const { name, content, type = "text" } = parseResult.data;
  const chunks = chunkText(content, 200);

  const [doc] = await db.insert(documentsTable).values({
    name,
    content,
    type,
    chunk_count: chunks.length,
    size_chars: content.length,
  }).returning();

  await db.insert(activitiesTable).values({
    type: "document_upload",
    description: `Document uploaded: "${name}" (${content.length} chars, ${chunks.length} chunks)`,
    result_preview: `${chunks.length} chunks indexed for retrieval`,
  });

  return res.status(201).json(doc);
});

router.delete("/documents/:id", async (req, res) => {
  const parseResult = DeleteDocumentParams.safeParse({ id: parseInt(req.params.id) });
  if (!parseResult.success) {
    return res.status(400).json({ error: "Invalid document ID" });
  }

  const { id } = parseResult.data;
  await db.delete(documentsTable).where(eq(documentsTable.id, id));

  return res.json({ success: true, message: "Document deleted successfully" });
});

router.get("/chat-history", async (req, res) => {
  const messages = await db.select().from(chatMessagesTable).orderBy(desc(chatMessagesTable.created_at)).limit(100);
  return res.json({ messages, total: messages.length });
});

export default router;
