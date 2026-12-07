"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavbarItem {
  href: string;
  label: string;
  isHome?: boolean;
}

export function AdaptiveNavbarShell({
  items,
  rightSlot,
}: {
  items: NavbarItem[];
  rightSlot: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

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
        "sticky top-0 z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex justify-center",
        isScrolled ? "pt-3 px-4" : "pt-0 px-0"
      )}
    >
      <div
        className={cn(
          "w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-between",
          isScrolled
            ? "max-w-5xl rounded-full bg-background/85 backdrop-blur-md border border-border/80 px-5 py-2 shadow-xl shadow-black/15 dark:shadow-black/50"
            : "container mx-auto h-16 px-4 bg-background/95 backdrop-blur border-b border-border/60"
        )}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            aria-label="A-1412.dev"
            className="flex items-center transition-transform duration-200 hover:scale-[1.02]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-a1412-light-transparent.svg"
              alt="A-1412.dev"
              className={cn(
                "block w-auto object-contain transition-all duration-300 dark:hidden",
                isScrolled ? "h-7" : "h-8"
              )}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-a1412-exact-transparent.svg"
              alt="A-1412.dev"
              className={cn(
                "hidden w-auto object-contain transition-all duration-300 dark:block",
                isScrolled ? "h-7" : "h-8"
              )}
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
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
                    ? "bg-primary/12 text-primary font-semibold border border-primary/25 shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60 border border-transparent"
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
        <div className="flex items-center gap-2">{rightSlot}</div>
      </div>
    </header>
  );
}
