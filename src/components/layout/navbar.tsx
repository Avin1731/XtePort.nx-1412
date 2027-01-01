import { auth } from "@/auth"
import {
  AdaptiveNavbarShell,
  type NavbarItem,
  type NavbarUser,
} from "@/components/layout/adaptive-navbar-shell"
import { LanguageToggle } from "@/components/layout/language-toggle"
import { UserNav } from "@/components/layout/user-nav"
import { NotificationPopover } from "@/components/notifications/notification-popover"
import { ThemeToggle } from "@/components/theme-toggle"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

export async function Navbar() {
  const [session, locale] = await Promise.all([auth(), getServerLocale()])
  const t = getDictionary(locale)

  const items: NavbarItem[] = [
    { href: "/", label: t.nav.home, isHome: true },
    { href: "/about", label: t.nav.about },
    { href: "/projects", label: t.nav.projects },
    { href: "/blog", label: t.nav.blog },
    { href: "/guestbook", label: t.nav.guestbook },
  ]

  const isAdmin = Boolean(
    session?.user?.email && session.user.email === process.env.ADMIN_EMAIL
  )

  const user: NavbarUser | null = session?.user
    ? {
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
        isAdmin,
      }
    : null

  return (
    <AdaptiveNavbarShell
      items={items}
      user={user}
      rightSlot={
        <>
          <div className="hidden items-center gap-2 md:flex">
            <LanguageToggle />
            <ThemeToggle />
          </div>
          {session?.user && <NotificationPopover />}
          <div className="hidden items-center md:flex">
            <UserNav />
          </div>
        </>
      }
    />
  )
}
