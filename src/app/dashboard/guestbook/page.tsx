import { auth } from "@/auth";
import { db } from "@/lib/db";
import { guestbook, users, guestbookReplies, guestbookLikes } from "@/db/schema"; // guestbookLikes dipakai di SQL
import { desc, eq, sql } from "drizzle-orm";
import { redirect } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { DeleteGuestbookButton } from "@/components/dashboard/guestbook/delete-button";
import { ThreadSheet } from "@/components/dashboard/guestbook/thread-sheet";
import { MarkReadButton } from "@/components/dashboard/guestbook/mark-read-button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Mail, ListFilter, X } from "lucide-react";
import Link from "next/link";

const TOPICS = [
    { name: "General", slug: "General" },
    { name: "Tech Talk", slug: "Tech Talk" },
    { name: "Feedback", slug: "Feedback" },
    { name: "Bug Report", slug: "Bug Report" },
    { name: "Hire Me", slug: "Hire Me" },
];

const getTopicColor = (topic: string) => {
    switch (topic) {
        case "Bug Report": return "bg-red-500/10 text-red-500 border-red-500/20";
        case "Hire Me": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
        case "Tech Talk": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
        case "Feedback": return "bg-purple-500/10 text-purple-500 border-purple-500/20";
        default: return "bg-secondary text-secondary-foreground";
    }
};

type Props = {
    searchParams: Promise<{ topic?: string }>;
};

export default async function GuestbookDashboard({ searchParams }: Props) {
  const session = await auth();
  if (session?.user?.email !== process.env.ADMIN_EMAIL) {
    redirect("/");
  }

  const params = await searchParams;
  const currentTopic = params.topic;

  const entries = await db
    .select({
      id: guestbook.id,
      message: guestbook.message,
      topic: guestbook.topic,
      createdAt: guestbook.createdAt,
      isRead: guestbook.isRead,
      user: {
        name: users.name,
        email: users.email,
        image: users.image,
      },
      replyCount: sql<number>`(
        SELECT count(*) FROM ${guestbookReplies} 
        WHERE ${guestbookReplies.guestbookId} = ${guestbook.id}
      )`.mapWith(Number),
      likeCount: sql<number>`(
        SELECT count(*) FROM ${guestbookLikes} 
        WHERE ${guestbookLikes.guestbookId} = ${guestbook.id}
      )`.mapWith(Number)
    })
    .from(guestbook)
    .leftJoin(users, eq(guestbook.userId, users.id))
    .where(currentTopic ? eq(guestbook.topic, currentTopic) : undefined)
    .orderBy(desc(guestbook.createdAt));

  // Gunakan unreadCount di UI
  const unreadCount = entries.filter(e => !e.isRead).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Guestbook Manager
            </h1>
            <p className="text-sm text-muted-foreground">
              Review visitor comments and moderate threaded discussions.
            </p>
          </div>
          <div className="w-fit rounded-full border border-border/80 bg-card px-3 py-1.5 text-xs tabular-nums text-muted-foreground">
            Unread: <span className="font-semibold text-foreground">{unreadCount}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-border/60 pb-3">
          <div className="mr-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <ListFilter className="h-3.5 w-3.5" />
            <span>Filter:</span>
          </div>

          <Link
            href="/dashboard/guestbook"
            className={cn(
              "inline-flex min-h-9 items-center gap-1 rounded-full border px-3 py-1.5 text-xs transition-colors",
              !currentTopic
                ? "border-foreground bg-foreground font-medium text-background"
                : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
            )}
          >
            All {currentTopic && <X className="ml-0.5 h-3 w-3" />}
          </Link>

          {TOPICS.map((item) => {
            const isActive = currentTopic === item.slug;
            return (
              <Link
                key={item.name}
                href={`/dashboard/guestbook?topic=${encodeURIComponent(item.slug)}`}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-full border px-3 py-1.5 text-xs transition-colors",
                  isActive
                    ? cn(getTopicColor(item.name), "border-current font-medium")
                    : "border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid gap-3">
        {entries.length === 0 ? (
            <div className="flex flex-col items-center rounded-xl border border-dashed bg-muted/20 px-4 py-16 text-center text-muted-foreground">
                <Mail className="mb-3 h-9 w-9 opacity-25" />
                <p className="text-sm font-medium text-foreground">
                    No messages found {currentTopic && `in "${currentTopic}"`}.
                </p>
                {currentTopic && (
                    <Link href="/dashboard/guestbook" className="mt-2 text-xs text-primary hover:underline">
                        Clear filter
                    </Link>
                )}
            </div>
        ) : (
            entries.map((entry) => (
            <div
                key={entry.id}
                className={cn(
                    "flex flex-col gap-4 rounded-xl border p-4 transition-colors sm:flex-row",
                    !entry.isRead
                        ? "border-primary/30 bg-primary/[0.04]"
                        : "border-border/80 bg-card hover:border-border"
                )}
            >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                    <Avatar className="h-10 w-10 shrink-0 border border-border">
                        <AvatarImage src={entry.user?.image || ""} alt={entry.user?.name || "Guest"} />
                        <AvatarFallback className="bg-muted text-xs font-semibold">
                            {entry.user?.name?.[0] || "?"}
                        </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                            <div className="min-w-0 space-y-0.5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h2 className="truncate text-sm font-semibold">
                                        {entry.user?.name || "Guest"}
                                    </h2>
                                    <Badge variant="outline" className={cn("h-5 border px-1.5 text-[10px] font-medium", getTopicColor(entry.topic))}>
                                        {entry.topic}
                                    </Badge>
                                    {!entry.isRead && (
                                        <Badge variant="default" className="h-5 px-1.5 text-[10px]">
                                            New
                                        </Badge>
                                    )}
                                </div>
                                <p className="break-all text-xs text-muted-foreground sm:truncate">
                                    {entry.user?.email || "No email provided"}
                                </p>
                            </div>
                            <span className="shrink-0 whitespace-nowrap text-xs tabular-nums text-muted-foreground">
                                {formatDistanceToNow(new Date(entry.createdAt), { addSuffix: true })}
                            </span>
                        </div>
                        <p className={cn(
                            "break-words text-sm leading-relaxed",
                            !entry.isRead ? "font-medium text-foreground" : "text-foreground/90"
                        )}>
                            {entry.message}
                        </p>
                    </div>
                </div>

                <div className="flex shrink-0 items-center justify-end gap-1 border-t border-border/60 pt-3 sm:self-center sm:border-t-0 sm:pt-0">
                    <ThreadSheet 
                        guestbookId={entry.id} 
                        triggerCount={entry.replyCount} 
                    />
                    <DeleteGuestbookButton id={entry.id} />
                    {!entry.isRead && (
                        <MarkReadButton id={entry.id} />
                    )}
                </div>
            </div>
            ))
        )}
      </div>
    </div>
  );
}