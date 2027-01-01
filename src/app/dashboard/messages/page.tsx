import { formatDistance } from "date-fns";
import { desc, eq } from "drizzle-orm";
import { Mail, MailOpen, Trash2 } from "lucide-react";
import { deleteMessage, markMessageAsRead } from "@/actions/message";
import { ReplyDialog } from "@/components/dashboard/reply-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { messages, users } from "@/db/schema";
import { db } from "@/lib/db";
import { cn } from "@/lib/utils";

export default async function MessagesPage() {
  const entries = await db
    .select({
      id: messages.id,
      content: messages.content,
      isRead: messages.isRead,
      createdAt: messages.createdAt,
      userName: users.name,
      userImage: users.image,
      userEmail: users.email,
    })
    .from(messages)
    .leftJoin(users, eq(messages.userId, users.id))
    .orderBy(desc(messages.createdAt));

  const unreadCount = entries.filter((entry) => !entry.isRead).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Inbox Messages
          </h1>
          <p className="text-sm text-muted-foreground">
            Direct messages forwarded from visitors and the assistant.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full border border-border/80 bg-card px-3 py-1.5 tabular-nums">
            Total: <span className="font-semibold text-foreground">{entries.length}</span>
          </span>
          <span className="rounded-full border border-border/80 bg-card px-3 py-1.5 tabular-nums">
            Unread: <span className="font-semibold text-foreground">{unreadCount}</span>
          </span>
        </div>
      </div>

      <div className="grid gap-3">
        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-4 py-16 text-center text-muted-foreground">
            <Mail className="mb-3 h-9 w-9 opacity-25" />
            <p className="text-sm font-medium text-foreground">No messages yet</p>
            <p className="mt-1 text-xs">
              Visitor messages forwarded from the portfolio will appear here.
            </p>
          </div>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className={cn(
                "flex flex-col gap-4 rounded-xl border p-4 transition-colors sm:flex-row",
                entry.isRead
                  ? "border-border/80 bg-card"
                  : "border-primary/30 bg-primary/[0.04]"
              )}
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <Avatar className="h-10 w-10 shrink-0 border border-border">
                  <AvatarImage src={entry.userImage || ""} alt={entry.userName || "Guest"} />
                  <AvatarFallback className="text-xs font-semibold">
                    {entry.userName?.charAt(0) || "?"}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="truncate text-sm font-semibold">
                          {entry.userName || "Guest"}
                        </h2>
                        {!entry.isRead && (
                          <Badge variant="default" className="h-5 px-1.5 text-[10px]">
                            New
                          </Badge>
                        )}
                      </div>
                      <p className="break-all text-xs text-muted-foreground sm:truncate">
                        {entry.userEmail || "No email provided"}
                      </p>
                    </div>

                    <span className="shrink-0 whitespace-nowrap text-xs tabular-nums text-muted-foreground">
                      {entry.createdAt
                        ? formatDistance(new Date(entry.createdAt), new Date(), {
                            addSuffix: true,
                          })
                        : "-"}
                    </span>
                  </div>

                  <p className="break-words text-sm leading-relaxed text-foreground/90">
                    {entry.content}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-end gap-1 border-t border-border/60 pt-3 sm:self-center sm:border-t-0 sm:pt-0">
                <ReplyDialog
                  messageId={entry.id}
                  userName={entry.userName || "Guest"}
                  userEmail={entry.userEmail}
                />

                {!entry.isRead && (
                  <form action={markMessageAsRead.bind(null, entry.id)}>
                    <Button
                      variant="ghost"
                      size="icon"
                      type="submit"
                      aria-label="Mark message as read"
                      title="Mark as read"
                      className="h-9 w-9 text-muted-foreground hover:bg-accent hover:text-foreground"
                    >
                      <MailOpen className="h-4 w-4" />
                    </Button>
                  </form>
                )}

                <form action={deleteMessage.bind(null, entry.id)}>
                  <Button
                    variant="ghost"
                    size="icon"
                    type="submit"
                    aria-label="Delete message"
                    title="Delete message"
                    className="h-9 w-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
