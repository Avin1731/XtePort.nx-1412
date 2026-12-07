import Link from "next/link";
import { SocialLinks } from "@/components/layout/social-links";
import { getDictionary } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";

export async function Footer() {
  const locale = await getServerLocale();
  const t = getDictionary(locale);
  const year = new Date().getFullYear();

  const footerNav = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.projects, href: "/projects" },
    { label: t.nav.blog, href: "/blog" },
    { label: t.nav.guestbook, href: "/guestbook" },
  ];

  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto space-y-8 px-4 pt-10 pb-20 md:pb-10">
        {/* Top Row: Brand, Navigation, Socials */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm space-y-2">
            <Link
              href="/"
              aria-label="A-1412.dev"
              className="inline-flex items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-a1412-light-transparent.svg"
                alt="A-1412.dev"
                className="block h-7 w-auto dark:hidden"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-a1412-exact-transparent.svg"
                alt="A-1412.dev"
                className="hidden h-7 w-auto dark:block"
              />
            </Link>
            <p className="text-sm text-muted-foreground">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8 md:flex-col md:items-end md:gap-3">
            <nav
              aria-label={t.footer.navLabel}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
            >
              {footerNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <SocialLinks size="sm" className="justify-start md:justify-end" />
          </div>
        </div>

        {/* Bottom Bar: Copyright & Tech Credit */}
        <div className="flex flex-col items-start justify-between gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center md:pr-16">
          <p>
            &copy; {year} HC. Avin Paliling (A-1412). {t.footer.rights}
          </p>
          <p>
            {t.footer.builtWith} &bull;{" "}
            <a
              href="https://github.com/Avin1731/XtePort.nx-1412"
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium underline underline-offset-4 hover:text-primary"
            >
              {t.footer.sourceOnGithub}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}