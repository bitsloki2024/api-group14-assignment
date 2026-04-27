import { useState } from "react";
import { useAnalyzeSentiment } from "@workspace/api-client-react";
import type { SentimentRequestContext } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Loader2, ShieldAlert, AlertTriangle, CheckCircle, Info, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Sentiment() {
  const [text, setText] = useState("");
  const [context, setContext] = useState<SentimentRequestContext>("patient_feedback");
  const { mutate, isPending, data, error } = useAnalyzeSentiment();

  const handleAnalyze = () => {
    if (!text.trim()) return;
    mutate({ data: { text, context } });
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "negative": return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case "mixed": return <Activity className="h-5 w-5 text-yellow-500" />;
      default: return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return "bg-green-500/10 text-green-700 border-green-200";
      case "negative": return "bg-red-500/10 text-red-700 border-red-200";
      case "mixed": return "bg-yellow-500/10 text-yellow-700 border-yellow-200";
      default: return "bg-blue-500/10 text-blue-700 border-blue-200";
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sentiment & Clinical Flags</h1>
        <p className="text-muted-foreground mt-2">Analyze patient feedback or clinical notes for sentiment and potential clinical warning signs.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="flex flex-col h-full">
          <CardHeader>
            <CardTitle>Input Data</CardTitle>
            <CardDescription>Enter the text to be analyzed.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4">
            <div className="space-y-2">
              <Label htmlFor="context-type">Context</Label>
              <Select value={context} onValueChange={(v) => setContext(v as SentimentRequestContext)}>
                <SelectTrigger id="context-type">
                  <SelectValue placeholder="Select context" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="patient_feedback">Patient Feedback</SelectItem>
                  <SelectItem value="clinical_note">Clinical Note</SelectItem>
                  <SelectItem value="symptom_description">Symptom Description</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 flex-1 flex flex-col">
              <Label htmlFor="content">Text Content</Label>
              <Textarea 
                id="content"
                placeholder="Patient stated that..."
                className="flex-1 min-h-[300px] resize-none text-sm"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              className="w-full font-semibold" 
              size="lg"
              onClick={handleAnalyze} 
              disabled={isPending || !text.trim()}
            >
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldAlert className="mr-2 h-4 w-4" />}
              Analyze Text
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex flex-col h-full bg-muted/5 border-primary/20">
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>Sentiment and detected flags</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            {isPending ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary/40" />
                <p>Analyzing text semantics...</p>
              </div>
            ) : error ? (
              <div className="p-4 bg-destructive/10 text-destructive rounded-md border border-destructive/20">
                <p className="font-semibold">Error processing text</p>
                <p className="text-sm mt-1">Please try again or check your input.</p>
              </div>
            ) : data ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-background rounded-lg border shadow-sm">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Overall Sentiment</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {getSentimentIcon(data.sentiment)}
                      <span className="text-xl font-bold capitalize">{data.sentiment}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <h3 className="text-sm font-medium text-muted-foreground">Confidence</h3>
                    <span className="text-xl font-bold">{(data.confidence * 100).toFixed(1)}%</span>
                  </div>
                </div>

                {data.clinical_flags && data.clinical_flags.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-destructive mb-3 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Clinical Flags Detected
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {data.clinical_flags.map((flag, i) => (
                        <Badge key={i} variant="destructive" className="px-3 py-1">
                          {flag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Positive</span>
                      <span>{(data.scores.positive * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={data.scores.positive * 100} className="h-2 bg-muted" indicatorClassName="bg-green-500" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Neutral</span>
                      <span>{(data.scores.neutral * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={data.scores.neutral * 100} className="h-2 bg-muted" indicatorClassName="bg-blue-500" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Negative</span>
                      <span>{(data.scores.negative * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={data.scores.negative * 100} className="h-2 bg-muted" indicatorClassName="bg-red-500" />
                  </div>
                </div>

                {data.emotions && data.emotions.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Detected Emotions</h3>
                    <div className="space-y-3">
                      {data.emotions.map((emo, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <span className="w-24 text-sm capitalize">{emo.emotion}</span>
                          <Progress value={emo.intensity * 100} className="h-2 flex-1" />
                          <span className="w-12 text-xs text-right text-muted-foreground">{(emo.intensity * 100).toFixed(0)}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="pt-4 border-t text-xs text-muted-foreground text-center">
                  Model: {data.model_used}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground text-center">
                <ShieldAlert className="h-12 w-12 mb-4 opacity-20" />
                <p>Results will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
