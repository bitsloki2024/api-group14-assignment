import { Link, useLocation } from "wouter";
import { Activity, FileText, LayoutDashboard, MessageSquare, ShieldAlert, Library } from "lucide-react";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Summarize Notes", href: "/summarize", icon: FileText },
    { name: "Sentiment Analysis", href: "/sentiment", icon: ShieldAlert },
    { name: "Medical Q&A", href: "/qa", icon: MessageSquare },
    { name: "RAG Chat", href: "/rag", icon: Activity },
    { name: "Knowledge Base", href: "/documents", icon: Library },
  ];

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <div className="hidden border-r bg-sidebar md:block w-64 flex-shrink-0 flex-col">
        <div className="flex h-14 items-center border-b px-4 lg:h-16">
          <div className="flex items-center gap-2 font-bold text-primary text-xl">
            <Activity className="h-6 w-6" />
            <span>MediAI</span>
          </div>
        </div>
        <div className="flex-1 overflow-auto py-4">
          <nav className="grid items-start px-2 text-sm font-medium gap-1">
            {navigation.map((item) => {
              const isActive = location === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 transition-all hover:text-primary",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="border-t p-4">
          <div className="flex items-center gap-3 text-sm text-sidebar-foreground/70">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
              DR
            </div>
            <div>
              <p className="font-medium text-foreground">Dr. Reynolds</p>
              <p className="text-xs">Clinical User</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-6 lg:h-16 justify-between md:justify-end">
          <div className="flex items-center gap-2 font-bold text-primary md:hidden">
            <Activity className="h-5 w-5" />
            <span>MediAI</span>
          </div>
          <div className="text-sm text-muted-foreground flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500"></div>
            Secure Clinical Environment
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
