import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/layout/language-toggle"
import { UserNav } from "@/components/layout/user-nav"
import { Home } from "lucide-react"
import { auth } from "@/auth" // 👈 Import auth
import { NotificationPopover } from "@/components/notifications/notification-popover" // 👈 Import Notification
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

export async function Navbar() { // 👈 Ubah jadi async
  const [session, locale] = await Promise.all([auth(), getServerLocale()]); // 👈 Ambil session & locale
  const t = getDictionary(locale);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            aria-label="A-1412.dev"
            className="flex items-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-a1412-light-transparent.svg"
              alt="A-1412.dev"
              className="block h-8 w-auto dark:hidden"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-a1412-exact-transparent.svg"
              alt="A-1412.dev"
              className="hidden h-8 w-auto dark:block"
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            aria-label={t.nav.home}
            title={t.nav.home}
            className="flex items-center transition-colors hover:text-primary"
          >
            <Home className="h-4 w-4" />
            <span className="sr-only">{t.nav.home}</span>
          </Link>

          <Link href="/about" className="transition-colors hover:text-primary">
            {t.nav.about}
          </Link>
          <Link href="/projects" className="transition-colors hover:text-primary">
            {t.nav.projects}
          </Link>
          <Link href="/blog" className="transition-colors hover:text-primary">
            {t.nav.blog}
          </Link>
          <Link href="/guestbook" className="transition-colors hover:text-primary">
            {t.nav.guestbook}
          </Link>
        </nav>

        {/* Right Side (Language + Theme Toggle + Notif + Login) */}
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          
          {/* 👇 Notification Lonceng (Hanya muncul jika login) */}
          {session?.user && (
             <NotificationPopover />
          )}

          <UserNav />
        </div>
      </div>
    </header>
  )
}