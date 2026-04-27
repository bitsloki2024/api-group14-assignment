import { useState } from "react";
import { useSummarizeText } from "@workspace/api-client-react";
import type { SummarizeRequestType } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Loader2, FileText, CheckCircle2, Clock } from "lucide-react";

export default function Summarize() {
  const [text, setText] = useState("");
  const [type, setType] = useState<SummarizeRequestType>("clinical_note");
  const { mutate, isPending, data, error } = useSummarizeText();

  const handleSummarize = () => {
    if (!text.trim()) return;
    mutate({ data: { text, type } });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Clinical Summarization</h1>
        <p className="text-muted-foreground mt-2">Condense lengthy medical records into structured, high-yield summaries.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="flex flex-col h-full">
          <CardHeader>
            <CardTitle>Input Text</CardTitle>
            <CardDescription>Paste the medical text to be summarized.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4">
            <div className="space-y-2">
              <Label htmlFor="doc-type">Document Type</Label>
              <Select value={type} onValueChange={(v) => setType(v as SummarizeRequestType)}>
                <SelectTrigger id="doc-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="clinical_note">Clinical Note</SelectItem>
                  <SelectItem value="discharge_summary">Discharge Summary</SelectItem>
                  <SelectItem value="lab_report">Lab Report</SelectItem>
                  <SelectItem value="general">General Medical Text</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 flex-1 flex flex-col">
              <Label htmlFor="content">Medical Content</Label>
              <Textarea 
                id="content"
                placeholder="Patient presented with..."
                className="flex-1 min-h-[300px] resize-none font-mono text-sm"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              className="w-full font-semibold" 
              size="lg"
              onClick={handleSummarize} 
              disabled={isPending || !text.trim()}
            >
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
              Generate Summary
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col h-full bg-muted/10 border-primary/20">
          <CardHeader>
            <CardTitle>Structured Output</CardTitle>
            <CardDescription>AI-generated clinical summary</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {isPending ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary/40" />
                <p>Analyzing clinical context...</p>
              </div>
            ) : error ? (
              <div className="p-4 bg-destructive/10 text-destructive rounded-md border border-destructive/20">
                <p className="font-semibold">Error processing text</p>
                <p className="text-sm mt-1">Please try again or check your input.</p>
              </div>
            ) : data ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">Executive Summary</h3>
                  <div className="p-4 bg-background rounded-md border text-sm leading-relaxed shadow-sm">
                    {data.summary}
                  </div>
                </div>
                
                {data.key_points && data.key_points.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">Key Clinical Points</h3>
                    <ul className="space-y-2">
                      {data.key_points.map((point, i) => (
                        <li key={i} className="flex gap-2 items-start text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-4 border-t text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    Reduction: {data.word_count_original} → {data.word_count_summary} words
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Processed in {data.processing_time_ms}ms
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground text-center">
                <FileText className="h-12 w-12 mb-4 opacity-20" />
                <p>Results will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
