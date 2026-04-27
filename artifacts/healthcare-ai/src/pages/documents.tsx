import { useState } from "react";
import { useListDocuments, getListDocumentsQueryKey, useUploadDocument, useDeleteDocument } from "@workspace/api-client-react";
import type { UploadDocumentRequestType } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, Upload, FileText, Trash2, Library, AlertCircle } from "lucide-react";
import { format } from "date-fns";

export default function Documents() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<UploadDocumentRequestType>("clinical_guideline");

  const { data, isLoading } = useListDocuments({ query: { queryKey: getListDocumentsQueryKey() } });
  
  const uploadMutation = useUploadDocument({
    mutation: {
      onSuccess: () => {
        toast({ title: "Document uploaded", description: "Successfully indexed into knowledge base." });
        setName("");
        setContent("");
        queryClient.invalidateQueries({ queryKey: getListDocumentsQueryKey() });
      },
      onError: () => {
        toast({ variant: "destructive", title: "Upload failed", description: "Could not upload document." });
      }
    }
  });

  const deleteMutation = useDeleteDocument({
    mutation: {
      onSuccess: () => {
        toast({ title: "Document deleted", description: "Removed from knowledge base." });
        queryClient.invalidateQueries({ queryKey: getListDocumentsQueryKey() });
      }
    }
  });

  const handleUpload = () => {
    if (!name.trim() || !content.trim()) return;
    uploadMutation.mutate({ data: { name, content, type } });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this document?")) {
      deleteMutation.mutate({ id });
    }
  };

  const formatSize = (chars: number) => {
    if (chars < 1000) return `${chars} B`;
    return `${(chars / 1000).toFixed(1)} KB`;
  };

  const formatType = (typeStr: string) => {
    return typeStr.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
        <p className="text-muted-foreground mt-2">Manage medical protocols, guidelines, and research papers for the RAG system.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Upload Form */}
        <Card className="lg:col-span-1 h-fit shadow-sm border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Index New Document
            </CardTitle>
            <CardDescription>Add text to the searchable knowledge base.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="doc-name">Document Name</Label>
              <Input 
                id="doc-name" 
                placeholder="e.g., CAP Treatment Guidelines 2024" 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="doc-type">Document Type</Label>
              <Select value={type} onValueChange={(v) => setType(v as UploadDocumentRequestType)}>
                <SelectTrigger id="doc-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="clinical_guideline">Clinical Guideline</SelectItem>
                  <SelectItem value="research_paper">Research Paper</SelectItem>
                  <SelectItem value="manual">Manual/Protocol</SelectItem>
                  <SelectItem value="text">Plain Text</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="doc-content">Text Content</Label>
              <Textarea 
                id="doc-content" 
                placeholder="Paste the full text of the document here..." 
                className="h-[200px] resize-none text-sm"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <Button 
              className="w-full" 
              onClick={handleUpload}
              disabled={uploadMutation.isPending || !name.trim() || !content.trim()}
            >
              {uploadMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
              Upload & Index
            </Button>
          </CardContent>
        </Card>

        {/* Document List */}
        <Card className="lg:col-span-2 shadow-sm border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Library className="h-5 w-5" />
              Indexed Documents
            </CardTitle>
            <CardDescription>
              {data?.total ? `${data.total} documents available for RAG queries.` : 'No documents indexed yet.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : data?.documents && data.documents.length > 0 ? (
              <div className="rounded-md border overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="text-right">Chunks</TableHead>
                      <TableHead className="text-right">Size</TableHead>
                      <TableHead className="text-right">Date</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.documents.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="truncate max-w-[200px] block" title={doc.name}>
                              {doc.name}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-normal text-xs">
                            {formatType(doc.type)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground">{doc.chunk_count}</TableCell>
                        <TableCell className="text-right text-muted-foreground text-xs">{formatSize(doc.size_chars)}</TableCell>
                        <TableCell className="text-right text-muted-foreground text-xs whitespace-nowrap">
                          {format(new Date(doc.created_at), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => handleDelete(doc.id)}
                            disabled={deleteMutation.isPending}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
                <AlertCircle className="h-10 w-10 mb-4 opacity-50" />
                <p className="font-medium text-lg text-foreground">No documents found</p>
                <p className="text-sm mt-1">Upload clinical guidelines to power the RAG chatbot.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
