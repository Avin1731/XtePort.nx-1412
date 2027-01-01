import { auth, signIn, signOut } from "@/auth"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, LayoutDashboard, LogOut } from "lucide-react"
import Link from "next/link"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

export async function UserNav() {
  const [session, locale] = await Promise.all([auth(), getServerLocale()])
  const t = getDictionary(locale)

  if (!session?.user) {
    return (
      <form
        action={async () => {
          "use server"
          await signIn("google")
        }}
      >
        <Button variant="ghost" size="sm" className="h-10 px-3">
          {t.nav.signIn}
        </Button>
      </form>
    )
  }

  const isAdmin = session.user.email === process.env.ADMIN_EMAIL

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          aria-label={t.nav.accountMenu}
          className="relative h-10 w-10 rounded-full p-0"
        >
          <Avatar className="h-8 w-8">
            <AvatarImage src={session.user.image || ""} alt={session.user.name || ""} />
            <AvatarFallback>
              <User className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[min(14rem,calc(100vw-2rem))]" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="truncate text-sm font-medium leading-none">{session.user.name}</p>
            <p className="truncate text-xs leading-none text-muted-foreground">
              {session.user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {isAdmin && (
          <>
            <DropdownMenuItem asChild>
              <Link href="/dashboard" className="flex cursor-pointer items-center">
                <LayoutDashboard className="h-4 w-4" />
                <span>{t.nav.adminDashboard}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}

        <form
          action={async () => {
            "use server"
            await signOut({ redirectTo: "/" })
          }}
          className="w-full"
        >
          <DropdownMenuItem asChild variant="destructive">
            <button type="submit" className="w-full cursor-pointer">
              <LogOut className="h-4 w-4" />
              <span>{t.nav.logOut}</span>
            </button>
          </DropdownMenuItem>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}