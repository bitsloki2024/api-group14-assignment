import { useState, useEffect, useRef } from "react";
import { useRagChat, useGetChatHistory, getGetChatHistoryQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Send, Bot, User, Loader2, FileText, Database } from "lucide-react";
import { cn } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";

interface Message {
  id: string | number;
  role: "user" | "assistant";
  content: string;
  retrieved_chunks?: Array<{
    text: string;
    document_name: string;
    relevance_score: number;
  }>;
}

export default function RagChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data: history, isLoading: historyLoading } = useGetChatHistory({ 
    query: { queryKey: getGetChatHistoryQueryKey() } 
  });
  
  const { mutate: sendMessage, isPending } = useRagChat({
    mutation: {
      onSuccess: (data) => {
        setMessages(prev => [
          ...prev, 
          { 
            id: Date.now(), 
            role: "assistant", 
            content: data.response,
            retrieved_chunks: data.retrieved_chunks 
          }
        ]);
        queryClient.invalidateQueries({ queryKey: getGetChatHistoryQueryKey() });
      }
    }
  });

  useEffect(() => {
    if (history?.messages && messages.length === 0) {
      setMessages(history.messages.map(m => ({
        id: m.id,
        role: m.role as "user" | "assistant",
        content: m.content
      })));
    }
  }, [history, messages.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  const handleSend = () => {
    if (!input.trim() || isPending) return;
    
    const userMsg = input.trim();
    setInput("");
    
    setMessages(prev => [
      ...prev,
      { id: Date.now(), role: "user", content: userMsg }
    ]);
    
    sendMessage({ data: { message: userMsg } });
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col max-w-6xl mx-auto">
      <div className="mb-4">
        <h1 className="text-3xl font-bold tracking-tight">Knowledge Base Chat</h1>
        <p className="text-muted-foreground mt-2">Interact with your uploaded medical documents through conversational AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Chat Area */}
        <Card className="lg:col-span-2 flex flex-col h-full shadow-sm border-border/60">
          <CardHeader className="py-4 border-b bg-muted/10">
            <CardTitle className="text-lg flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              RAG Assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-0 min-h-0 overflow-hidden">
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              {historyLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground opacity-60 py-12">
                  <Database className="h-12 w-12 mb-4" />
                  <p>Ask a question about your uploaded documents.</p>
                  <p className="text-sm mt-2">Example: "What does the protocol say about managing hypertension?"</p>
                </div>
              ) : (
                <div className="space-y-6 pb-4">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={cn(
                        "flex gap-4 max-w-[85%]",
                        msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                      )}
                    >
                      <div className={cn(
                        "flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border",
                        msg.role === "user" ? "bg-primary text-primary-foreground border-primary" : "bg-muted border-border"
                      )}>
                        {msg.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                      </div>
                      <div className={cn(
                        "rounded-lg px-4 py-3 text-sm shadow-sm",
                        msg.role === "user" 
                          ? "bg-primary text-primary-foreground" 
                          : "bg-card border border-border/50 text-card-foreground leading-relaxed"
                      )}>
                        {msg.content.split('\n').map((line, i) => (
                          <p key={i} className={i > 0 ? "mt-2" : ""}>{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                  {isPending && (
                    <div className="flex gap-4 max-w-[85%]">
                      <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-muted border-border">
                        <Bot className="h-4 w-4" />
                      </div>
                      <div className="rounded-lg px-4 py-4 text-sm shadow-sm bg-card border border-border/50 flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                        <span className="text-muted-foreground">Searching documents...</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </ScrollArea>
            <div className="p-4 border-t bg-background">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex gap-2"
              >
                <Input 
                  placeholder="Type your medical query..." 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isPending}
                  className="flex-1"
                />
                <Button type="submit" disabled={!input.trim() || isPending}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        {/* Context Area */}
        <Card className="hidden lg:flex flex-col h-full shadow-sm border-border/60">
          <CardHeader className="py-4 border-b bg-muted/10">
            <CardTitle className="text-lg flex items-center gap-2 text-muted-foreground">
              <FileText className="h-5 w-5" />
              Retrieved Context
            </CardTitle>
            <CardDescription>Sources used for the latest answer</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-hidden">
            <ScrollArea className="h-full p-4">
              {messages.length > 0 && messages[messages.length - 1].retrieved_chunks ? (
                <div className="space-y-4">
                  {messages[messages.length - 1].retrieved_chunks!.map((chunk, i) => (
                    <div key={i} className="rounded-md border bg-muted/30 p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="font-mono text-xs truncate max-w-[70%]">
                          {chunk.document_name}
                        </Badge>
                        <span className="text-xs font-medium text-primary">
                          Match: {(chunk.relevance_score * 100).toFixed(0)}%
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-6">
                        "{chunk.text}"
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground opacity-50 py-12">
                  <Database className="h-8 w-8 mb-2" />
                  <p className="text-sm">No context retrieved yet.</p>
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
