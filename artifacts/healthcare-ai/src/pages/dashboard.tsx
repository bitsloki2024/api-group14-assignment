import { useGetStats, getGetStatsQueryKey, useGetRecentActivity, getGetRecentActivityQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { Activity, FileText, LayoutDashboard, MessageSquare, ShieldAlert, Library, Loader2, ArrowRight } from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetStats({ query: { queryKey: getGetStatsQueryKey() } });
  const { data: activityList, isLoading: activityLoading } = useGetRecentActivity({ query: { queryKey: getGetRecentActivityQueryKey() } });

  const quickActions = [
    { name: "Summarize Clinical Notes", href: "/summarize", icon: FileText, desc: "Condense long patient histories and discharge summaries." },
    { name: "Analyze Patient Sentiment", href: "/sentiment", icon: ShieldAlert, desc: "Evaluate feedback for clinical flags and sentiment." },
    { name: "Medical Question Answering", href: "/qa", icon: MessageSquare, desc: "Get AI answers backed by medical literature." },
    { name: "Query Knowledge Base", href: "/rag", icon: Activity, desc: "Chat directly with uploaded medical protocols." },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Clinical Intelligence Dashboard</h1>
        <p className="text-muted-foreground mt-2 text-lg">Overview of your AI-assisted tasks and recent activities.</p>
      </div>

      {statsLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map(i => (
            <Card key={i} className="animate-pulse bg-muted/20"><CardHeader className="h-24"></CardHeader></Card>
          ))}
        </div>
      ) : stats ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Summarizations</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total_summarizations}</div>
              <p className="text-xs text-muted-foreground">Clinical notes processed</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sentiment Analyses</CardTitle>
              <ShieldAlert className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total_sentiment_analyses}</div>
              <p className="text-xs text-muted-foreground">Feedback items analyzed</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Q&A Queries</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total_qa_queries}</div>
              <p className="text-xs text-muted-foreground">{stats.avg_confidence_score ? `${(stats.avg_confidence_score * 100).toFixed(1)}% avg confidence` : 'No data yet'}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Documents Indexed</CardTitle>
              <Library className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total_documents}</div>
              <p className="text-xs text-muted-foreground">In RAG knowledge base</p>
            </CardContent>
          </Card>
        </div>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Quick Actions</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {quickActions.map((action) => (
              <Link key={action.name} href={action.href}>
                <Card className="h-full hover:bg-muted/50 transition-colors cursor-pointer border-border/50 shadow-sm hover:shadow-md">
                  <CardHeader>
                    <action.icon className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="text-base">{action.name}</CardTitle>
                    <CardDescription>{action.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <Card className="border-border/50 shadow-sm">
            <CardContent className="p-0">
              {activityLoading ? (
                <div className="p-8 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
              ) : activityList?.activities && activityList.activities.length > 0 ? (
                <div className="divide-y divide-border">
                  {activityList.activities.slice(0, 5).map((activity) => (
                    <div key={activity.id} className="p-4 flex gap-4 items-start">
                      <div className="bg-primary/10 p-2 rounded-full text-primary mt-0.5">
                        {activity.type === 'summarization' && <FileText className="h-4 w-4" />}
                        {activity.type === 'sentiment' && <ShieldAlert className="h-4 w-4" />}
                        {activity.type === 'qa' && <MessageSquare className="h-4 w-4" />}
                        {activity.type === 'rag_chat' && <Activity className="h-4 w-4" />}
                        {activity.type === 'document_upload' && <Library className="h-4 w-4" />}
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium leading-none">{activity.description}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">{activity.result_preview}</p>
                        <p className="text-xs text-muted-foreground pt-1">
                          {format(new Date(activity.timestamp), "MMM d, h:mm a")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <p>No recent activity found.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
