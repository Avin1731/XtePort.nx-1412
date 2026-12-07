import Link from "next/link";
import { SocialLinks } from "@/components/layout/social-links";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Guestbook", href: "/guestbook" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto space-y-8 px-4 pt-10 pb-20 md:pb-10">
        {/* Top Row: Brand, Navigation, Socials */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm space-y-2">
            <Link href="/" className="inline-block text-lg font-bold tracking-tight">
              A-1412<span className="text-primary">.dev</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Full-stack web &amp; AI engineering portfolio by HC. Avin Paliling.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8 md:flex-col md:items-end md:gap-3">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
            >
              {FOOTER_NAV.map((item) => (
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
          <p>&copy; {year} HC. Avin Paliling (A-1412). All rights reserved.</p>
          <p>
            Built with Next.js &amp; Tailwind CSS &bull;{" "}
            <a
              href="https://github.com/Avin1731/XtePort.nx-1412"
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium underline underline-offset-4 hover:text-primary"
            >
              Source on GitHub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}