"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutDashboard, LogIn, LogOut, Menu, User } from "lucide-react";
import { signIn, signOut } from "next-auth/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export interface NavbarItem {
  href: string;
  label: string;
  isHome?: boolean;
}

export interface NavbarUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  isAdmin?: boolean;
}

export function AdaptiveNavbarShell({
  items,
  user,
  rightSlot,
}: {
  items: NavbarItem[];
  user?: NavbarUser | null;
  rightSlot: React.ReactNode;
}) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateScrolled = () => {
      // Hysteresis prevents header flicker when stopping near the threshold
      if (window.scrollY > 48) {
        setIsScrolled(true);
      } else if (window.scrollY < 16) {
        setIsScrolled(false);
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrolled);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScrolled();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 flex w-full justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isScrolled ? "px-3 pt-2 sm:px-4 sm:pt-3" : "px-0 pt-0"
      )}
    >
      <div
        className={cn(
          "flex w-full items-center justify-between gap-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isScrolled
            ? "max-w-5xl rounded-full border border-border/80 bg-background/85 px-3 py-1.5 shadow-xl shadow-black/15 backdrop-blur-md dark:shadow-black/50 sm:px-5 sm:py-2"
            : "container mx-auto h-16 border-b border-border/60 bg-background/95 px-3 backdrop-blur sm:px-4"
        )}
      >
        {/* Mobile Drawer Trigger & Brand Logo */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={t.nav.openMenu}
                className="h-11 w-11 shrink-0 rounded-full md:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="flex w-[min(19rem,85vw)] flex-col gap-0 p-0"
            >
              {/* Drawer Header: Brand, Language & Theme */}
              <div className="flex h-14 items-center justify-between gap-2 border-b pl-4 pr-12">
                <SheetTitle className="sr-only">{t.nav.mobileNavTitle}</SheetTitle>
                <Link
                  href="/"
                  aria-label="A-1412.dev"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-w-0 items-center"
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
                </Link>
                <div className="flex shrink-0 items-center gap-1">
                  <LanguageToggle />
                  <ThemeToggle />
                </div>
              </div>

              {/* Drawer Navigation */}
              <nav
                aria-label={t.nav.mobileNavTitle}
                className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
              >
                {items.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-11 items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 font-semibold text-primary"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                      )}
                    >
                      {item.isHome && <Home className="h-4 w-4 shrink-0" />}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Drawer Account Footer */}
              <div className="mt-auto space-y-2 border-t p-3">
                {!user ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11 w-full justify-center gap-2"
                    onClick={() => {
                      setMobileOpen(false);
                      signIn("google");
                    }}
                  >
                    <LogIn className="h-4 w-4" />
                    {t.nav.signIn}
                  </Button>
                ) : (
                  <>
                    <div className="flex items-center gap-3 rounded-lg px-2 py-1.5">
                      <Avatar className="h-9 w-9 shrink-0 border">
                        <AvatarImage
                          src={user.image || ""}
                          alt={user.name || "User"}
                        />
                        <AvatarFallback>
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium leading-tight">
                          {user.name || "User"}
                        </p>
                        <p className="truncate text-xs leading-tight text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    {user.isAdmin && (
                      <Link
                        href="/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-10 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                      >
                        <LayoutDashboard className="h-4 w-4 shrink-0 text-muted-foreground" />
                        <span>{t.nav.adminDashboard}</span>
                      </Link>
                    )}

                    <Button
                      type="button"
                      variant="ghost"
                      className="h-10 w-full justify-start gap-2.5 px-3 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => {
                        setMobileOpen(false);
                        signOut({ callbackUrl: "/" });
                      }}
                    >
                      <LogOut className="h-4 w-4 shrink-0" />
                      <span>{t.nav.logOut}</span>
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>

          <Link
            href="/"
            aria-label="A-1412.dev"
            className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.02]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-a1412-light-transparent.svg"
              alt="A-1412.dev"
              className={cn(
                "block w-auto object-contain transition-all duration-300 dark:hidden",
                isScrolled ? "h-6 sm:h-7" : "h-7 sm:h-8"
              )}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-a1412-exact-transparent.svg"
              alt="A-1412.dev"
              className={cn(
                "hidden w-auto object-contain transition-all duration-300 dark:block",
                isScrolled ? "h-6 sm:h-7" : "h-7 sm:h-8"
              )}
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
          {items.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-all duration-200",
                  isActive
                    ? "border border-primary/25 bg-primary/12 font-semibold text-primary shadow-xs"
                    : "border border-transparent text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                {item.isHome ? (
                  <>
                    <Home className="h-4 w-4" />
                    <span className="sr-only">{item.label}</span>
                  </>
                ) : (
                  item.label
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Side Controls */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">{rightSlot}</div>
      </div>
    </header>
  );
}
