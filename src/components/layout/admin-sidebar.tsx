"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Award,
  FolderOpen,
  Home,
  Layers,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquare,
  Moon,
  PenTool,
  Sun,
  UserRound,
} from "lucide-react"
import { signOut } from "next-auth/react"
import { useTheme } from "next-themes"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AdminSidebarProps {
  user?: {
    name?: string | null
    email?: string | null
    image?: string | null
  }
  counts?: { messages: number; guestbook: number }
  onNavigate?: () => void
}

const WORKSPACE_ITEMS = [
  { title: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { title: "Blog Posts", href: "/dashboard/blog", icon: PenTool },
  { title: "Profile", href: "/dashboard/profile", icon: UserRound },
  { title: "Projects", href: "/dashboard/projects", icon: FolderOpen },
  { title: "Certificates", href: "/dashboard/certificates", icon: Award },
  { title: "Tech Stack", href: "/dashboard/tech", icon: Layers },
  { title: "Guestbook", href: "/dashboard/guestbook", icon: MessageSquare },
  { title: "Inbox", href: "/dashboard/messages", icon: Mail },
] as const

export function AdminSidebar({
  user,
  counts = { messages: 0, guestbook: 0 },
  onNavigate,
}: AdminSidebarProps) {
  const pathname = usePathname()
  const { setTheme, resolvedTheme } = useTheme()

  const isItemActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard"
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Brand & Theme Toggle */}
      <div className="flex h-14 items-center justify-between gap-2 border-b border-sidebar-border pl-4 pr-12 lg:px-4">
        <Link
          href="/"
          onClick={onNavigate}
          aria-label="A-1412.dev"
          className="flex min-w-0 items-center gap-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-a1412-light-transparent.svg"
            alt="A-1412.dev"
            className="block h-6 w-auto shrink-0 object-contain dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-a1412-exact-transparent.svg"
            alt="A-1412.dev"
            className="hidden h-6 w-auto shrink-0 object-contain dark:block"
          />
          <span className="rounded-md bg-sidebar-accent px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Admin
          </span>
        </Link>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Toggle theme"
          className="relative h-9 w-9 shrink-0 rounded-lg text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Admin navigation"
        className="flex-1 overflow-y-auto px-3 py-4"
      >
        <p className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Workspace
        </p>
        <div className="space-y-1">
          {WORKSPACE_ITEMS.map((item) => {
            const active = isItemActive(item.href)
            const badgeCount =
              item.title === "Inbox"
                ? counts.messages
                : item.title === "Guestbook"
                  ? counts.guestbook
                  : 0

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors lg:min-h-10",
                  active
                    ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                    : "font-medium text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                )}
              >
                <span className="flex items-center gap-3 truncate">
                  <item.icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active
                        ? "text-sidebar-accent-foreground"
                        : "text-muted-foreground"
                    )}
                  />
                  <span className="truncate">{item.title}</span>
                </span>

                {badgeCount > 0 && (
                  <Badge
                    variant="secondary"
                    className="h-5 min-w-5 justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold tabular-nums text-primary-foreground"
                  >
                    {badgeCount}
                  </Badge>
                )}
              </Link>
            )
          })}
        </div>

        <div className="my-4 border-t border-sidebar-border" />

        <Link
          href="/"
          onClick={onNavigate}
          className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-foreground lg:min-h-10"
        >
          <Home className="h-4 w-4 shrink-0" />
          <span className="truncate">Home Website</span>
        </Link>
      </nav>

      {/* Account & Sign Out */}
      <div className="mt-auto space-y-2 border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-1.5">
          <Avatar className="h-9 w-9 shrink-0 border border-sidebar-border">
            <AvatarImage src={user?.image || ""} alt={user?.name || "Admin"} />
            <AvatarFallback className="bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground">
              {user?.name?.charAt(0) || "A"}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium leading-tight">
              {user?.name || "Admin"}
            </p>
            <p className="truncate text-xs leading-tight text-muted-foreground">
              {user?.email || "Administrator"}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="ghost"
          className="h-10 w-full justify-start gap-2.5 px-3 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          onClick={() => signOut({ callbackUrl: "/" })}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}
