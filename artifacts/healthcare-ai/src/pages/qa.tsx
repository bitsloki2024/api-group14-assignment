import { useState } from "react";
import { useAnswerQuestion } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, MessageSquare, BookOpen, AlertCircle, HelpCircle } from "lucide-react";

export default function QA() {
  const [question, setQuestion] = useState("");
  const [context, setContext] = useState("");
  const { mutate, isPending, data, error } = useAnswerQuestion();

  const handleAsk = () => {
    if (!question.trim()) return;
    mutate({ data: { question, context: context.trim() || undefined } });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Medical Q&A</h1>
        <p className="text-muted-foreground mt-2">Ask clinical questions and receive evidence-based answers with confidence scores.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Query Formulation</CardTitle>
          <CardDescription>Enter your medical question and optional context.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="question">Medical Question <span className="text-destructive">*</span></Label>
            <Input 
              id="question"
              placeholder="e.g., What are the first-line treatments for community-acquired pneumonia in adults?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="text-lg py-6"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleAsk();
                }
              }}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="context">Clinical Context (Optional)</Label>
            <Textarea 
              id="context"
              placeholder="e.g., Patient is a 65-year-old male with a history of hypertension..."
              className="min-h-[100px] resize-y"
              value={context}
              onChange={(e) => setContext(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">Providing context can improve answer specificity.</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full font-semibold" 
            size="lg"
            onClick={handleAsk} 
            disabled={isPending || !question.trim()}
          >
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <MessageSquare className="mr-2 h-4 w-4" />}
            Get Answer
          </Button>
        </CardFooter>
      </Card>

      {isPending ? (
        <Card className="border-primary/20 bg-muted/5">
          <CardContent className="flex flex-col items-center justify-center py-16 text-muted-foreground space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary/40" />
            <p>Searching medical knowledge base...</p>
          </CardContent>
        </Card>
      ) : error ? (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="py-8 text-center text-destructive">
            <AlertCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="font-semibold text-lg">Failed to retrieve answer</p>
            <p className="mt-1">Please try rephrasing your question.</p>
          </CardContent>
        </Card>
      ) : data ? (
        <Card className="border-primary/30 shadow-md">
          <CardHeader className="pb-3 border-b bg-muted/10 flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-lg">AI Answer</CardTitle>
              <CardDescription>Generated using {data.model_used}</CardDescription>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs text-muted-foreground mb-1">Confidence Score</span>
              <Badge variant={data.confidence > 0.8 ? "default" : data.confidence > 0.6 ? "secondary" : "destructive"} className="text-sm">
                {(data.confidence * 100).toFixed(1)}%
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none text-foreground leading-relaxed">
              {data.answer.split('\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-md bg-amber-500/10 border border-amber-500/20 p-4 flex gap-3 text-amber-800 dark:text-amber-200">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <div className="text-sm">
                <span className="font-semibold">Disclaimer: </span>
                {data.disclaimer}
              </div>
            </div>

            {data.sources && data.sources.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2 text-muted-foreground">
                  <BookOpen className="h-4 w-4" />
                  Sources & References
                </h3>
                <ScrollArea className="h-[120px] rounded-md border p-4 bg-muted/5">
                  <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-4">
                    {data.sources.map((source, i) => (
                      <li key={i}>{source}</li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            )}

            {data.related_questions && data.related_questions.length > 0 && (
              <div className="pt-4 border-t space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2 text-muted-foreground">
                  <HelpCircle className="h-4 w-4" />
                  Related Questions
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data.related_questions.map((q, i) => (
                    <Badge 
                      key={i} 
                      variant="outline" 
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-3 py-1.5 font-normal"
                      onClick={() => setQuestion(q)}
                    >
                      {q}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
