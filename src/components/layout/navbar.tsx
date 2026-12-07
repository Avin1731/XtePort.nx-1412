import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/layout/language-toggle"
import { AdaptiveNavbarShell, type NavbarItem } from "@/components/layout/adaptive-navbar-shell"
import { UserNav } from "@/components/layout/user-nav"
import { auth } from "@/auth"
import { NotificationPopover } from "@/components/notifications/notification-popover"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

export async function Navbar() {
  const [session, locale] = await Promise.all([auth(), getServerLocale()]);
  const t = getDictionary(locale);

  const items: NavbarItem[] = [
    { href: "/", label: t.nav.home, isHome: true },
    { href: "/about", label: t.nav.about },
    { href: "/projects", label: t.nav.projects },
    { href: "/blog", label: t.nav.blog },
    { href: "/guestbook", label: t.nav.guestbook },
  ];

  return (
    <AdaptiveNavbarShell
      items={items}
      rightSlot={
        <>
          <LanguageToggle />
          <ThemeToggle />
          {session?.user && <NotificationPopover />}
          <UserNav />
        </>
      }
    />
  );
}