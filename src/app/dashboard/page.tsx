import { Eye, FileText, Fingerprint, FolderGit2, MessageSquare, Users } from "lucide-react";
import { getDashboardStats } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  const metrics = [
    {
      label: "Unique Visitors",
      value: stats.uniqueVisitors,
      helper: "Distinct IP addresses",
      icon: Fingerprint,
      featured: true,
    },
    {
      label: "Total Visits (Hits)",
      value: stats.totalVisits,
      helper: "Total page loads",
      icon: Users,
    },
    {
      label: "Blog Read Count",
      value: stats.totalViews,
      helper: "Article engagements",
      icon: Eye,
    },
    {
      label: "Published Posts",
      value: stats.posts,
      helper: "Active articles",
      icon: FileText,
    },
    {
      label: "Guestbook",
      value: stats.guestbook,
      helper: "Messages received",
      icon: MessageSquare,
    },
    {
      label: "Projects",
      value: stats.projects,
      helper: "Portfolio items",
      icon: FolderGit2,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="text-sm text-muted-foreground">
          Traffic, content, and community metrics at a glance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <Card
            key={metric.label}
            className="border-border/80 bg-card shadow-xs transition-colors hover:border-border"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.label}
              </CardTitle>
              <div
                className={
                  metric.featured
                    ? "flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"
                    : "flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground"
                }
              >
                <metric.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-2xl font-semibold tracking-tight tabular-nums">
                {metric.value.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">{metric.helper}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
