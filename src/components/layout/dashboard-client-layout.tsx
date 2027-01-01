"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Bell, Mail, Menu, MessageSquare } from "lucide-react"
import { AdminSidebar } from "@/components/layout/admin-sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"

interface UserProps {
  name?: string | null
  email?: string | null
  image?: string | null
}

interface DashboardClientLayoutProps {
  children: React.ReactNode
  user: UserProps | undefined
  counts?: { messages: number; guestbook: number }
}

const ROUTE_TITLES: Array<{ prefix: string; title: string; exact?: boolean }> = [
  { prefix: "/dashboard", title: "Overview", exact: true },
  { prefix: "/dashboard/blog", title: "Blog Posts" },
  { prefix: "/dashboard/profile", title: "Profile" },
  { prefix: "/dashboard/projects", title: "Projects" },
  { prefix: "/dashboard/certificates", title: "Certificates" },
  { prefix: "/dashboard/tech", title: "Tech Stack" },
  { prefix: "/dashboard/guestbook", title: "Guestbook" },
  { prefix: "/dashboard/messages", title: "Inbox" },
]

function getRouteTitle(pathname: string) {
  const match = ROUTE_TITLES.find((item) =>
    item.exact ? pathname === item.prefix : pathname.startsWith(item.prefix)
  )
  return match?.title ?? "Dashboard"
}

export function DashboardClientLayout({
  children,
  user,
  counts = { messages: 0, guestbook: 0 },
}: DashboardClientLayoutProps) {
  const pathname = usePathname()
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isNotifOpen, setIsNotifOpen] = useState(false)

  const totalUnread = counts.messages + counts.guestbook
  const pageTitle = getRouteTitle(pathname)

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Desktop Persistent Left Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-sidebar-border lg:bg-sidebar">
        <AdminSidebar user={user} counts={counts} />
      </aside>

      {/* Mobile & Tablet Drawer */}
      <Sheet open={isMobileSidebarOpen} onOpenChange={setIsMobileSidebarOpen}>
        <SheetContent
          side="left"
          className="w-[min(18rem,85vw)] p-0 lg:hidden"
        >
          <SheetTitle className="sr-only">Admin Navigation</SheetTitle>
          <AdminSidebar
            user={user}
            counts={counts}
            onNavigate={() => setIsMobileSidebarOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 w-full border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
          <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Open admin menu"
                className="-ml-2 h-11 w-11 shrink-0 lg:hidden"
                onClick={() => setIsMobileSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>

              <Link
                href="/"
                aria-label="A-1412.dev"
                className="flex shrink-0 items-center lg:hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-a1412-light-transparent.svg"
                  alt="A-1412.dev"
                  className="block h-6 w-auto object-contain dark:hidden"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo-a1412-exact-transparent.svg"
                  alt="A-1412.dev"
                  className="hidden h-6 w-auto object-contain dark:block"
                />
              </Link>

              <span className="hidden truncate text-sm font-medium text-muted-foreground lg:block">
                {pageTitle}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Popover open={isNotifOpen} onOpenChange={setIsNotifOpen}>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Admin notifications"
                    className="relative h-10 w-10 rounded-full"
                  >
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    {totalUnread > 0 && (
                      <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-[min(20rem,calc(100vw-2rem))] p-0"
                  align="end"
                >
                  <div className="flex items-center justify-between border-b bg-muted/40 px-4 py-3">
                    <h4 className="text-sm font-semibold">Notifications</h4>
                    {totalUnread > 0 && (
                      <Badge
                        variant="secondary"
                        className="h-5 rounded-full bg-primary px-2 text-[11px] font-semibold tabular-nums text-primary-foreground"
                      >
                        {totalUnread} new
                      </Badge>
                    )}
                  </div>

                  <div className="divide-y">
                    {totalUnread === 0 ? (
                      <div className="flex flex-col items-center gap-2 py-8 text-center text-muted-foreground">
                        <Bell className="h-6 w-6 opacity-30" />
                        <p className="text-xs">No new notifications</p>
                      </div>
                    ) : (
                      <>
                        <Link
                          href="/dashboard/messages"
                          onClick={() => setIsNotifOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                            <Mail className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="text-sm font-medium leading-none">
                              Inbox Messages
                            </p>
                            <p className="text-xs tabular-nums text-muted-foreground">
                              {counts.messages > 0
                                ? `${counts.messages} unread`
                                : "All caught up"}
                            </p>
                          </div>
                          {counts.messages > 0 && (
                            <span className="text-xs font-semibold tabular-nums text-foreground">
                              {counts.messages}
                            </span>
                          )}
                        </Link>

                        <Link
                          href="/dashboard/guestbook"
                          onClick={() => setIsNotifOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                            <MessageSquare className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="text-sm font-medium leading-none">
                              Guestbook
                            </p>
                            <p className="text-xs tabular-nums text-muted-foreground">
                              {counts.guestbook > 0
                                ? `${counts.guestbook} unread`
                                : "No new comments"}
                            </p>
                          </div>
                          {counts.guestbook > 0 && (
                            <span className="text-xs font-semibold tabular-nums text-foreground">
                              {counts.guestbook}
                            </span>
                          )}
                        </Link>
                      </>
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
