"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_ALIASES: Record<string, string> = {
  "next.js": "nextdotjs",
  nextjs: "nextdotjs",
  "next js": "nextdotjs",
  react: "react",
  "react.js": "react",
  typescript: "typescript",
  ts: "typescript",
  javascript: "javascript",
  js: "javascript",
  "tailwind css": "tailwindcss",
  tailwindcss: "tailwindcss",
  tailwind: "tailwindcss",
  motion: "framer",
  "framer motion": "framer",
  postgresql: "postgresql",
  postgres: "postgresql",
  neon: "neon",
  "drizzle orm": "drizzle",
  drizzle: "drizzle",
  prisma: "prisma",
  "node.js": "nodedotjs",
  nodejs: "nodedotjs",
  kotlin: "kotlin",
  python: "python",
  docker: "docker",
  git: "git",
  github: "github",
  vercel: "vercel",
  playwright: "playwright",
  figma: "figma",
  resend: "resend",
  "shadcn/ui": "shadcnui",
  shadcn: "shadcnui",
  express: "express",
  "express.js": "express",
  laravel: "laravel",
  php: "php",
  mysql: "mysql",
  redis: "redis",
  supabase: "supabase",
  firebase: "firebase",
  "google gemini": "googlegemini",
  gemini: "googlegemini",
};

const DARK_MONOCHROME_SLUGS = new Set([
  "nextdotjs",
  "github",
  "vercel",
  "drizzle",
  "framer",
  "resend",
  "shadcnui",
  "express",
  "prisma",
  "rust",
  "flask",
  "expo",
  "openai",
  "langchain",
  "socketdotio",
  "radixui",
  "linux",
  "openjdk",
]);

export function resolveTechIconSource(
  name: string,
  iconName?: string | null
): { src: string; slug: string | null; invertInDark: boolean } {
  const custom = iconName?.trim();
  if (custom && (/^https?:\/\//i.test(custom) || custom.startsWith("/"))) {
    return { src: custom, slug: null, invertInDark: false };
  }

  const rawCandidate = (custom || name).trim().toLowerCase();
  const withoutVersion = rawCandidate.replace(/\s+\d+(\.\d+)*$/, "").trim();

  const slug =
    ICON_ALIASES[rawCandidate] ??
    ICON_ALIASES[withoutVersion] ??
    withoutVersion
      .replace(/\.js$/i, "dotjs")
      .replace(/\./g, "dot")
      .replace(/[^a-z0-9]/g, "");

  return {
    src: `https://cdn.simpleicons.org/${encodeURIComponent(slug)}`,
    slug,
    invertInDark: DARK_MONOCHROME_SLUGS.has(slug),
  };
}

const INLINE_TECH_SVGS: Record<string, React.ReactNode> = {
  openai: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-foreground"
    >
      <path d="M12 3a4.5 4.5 0 0 0-3.9 2.25L5.2 10.3a4.5 4.5 0 0 0 0 4.5l2.9 5.05A4.5 4.5 0 0 0 12 22a4.5 4.5 0 0 0 3.9-2.15l2.9-5.05a4.5 4.5 0 0 0 0-4.5l-2.9-5.05A4.5 4.5 0 0 0 12 3Z" />
      <circle cx="12" cy="12" r="2.25" />
    </svg>
  ),
  playwright: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
    >
      <path d="M4 5.5C4 4.7 4.7 4 5.5 4h13c.8 0 1.5.7 1.5 1.5v5.8c0 4.4-3.6 8.2-8 8.7-4.4-.5-8-4.3-8-8.7V5.5Z" />
      <path d="M8.5 10h.01" />
      <path d="M15.5 10h.01" />
      <path d="M9.5 14a3.5 3.5 0 0 0 5 0" />
    </svg>
  ),
};

export function TechLogo({
  name,
  iconName,
  className,
}: {
  name: string;
  iconName?: string | null;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const { src, slug, invertInDark } = resolveTechIconSource(name, iconName);

  if (slug && INLINE_TECH_SVGS[slug]) {
    return <span className={cn("inline-flex items-center justify-center", className)}>{INLINE_TECH_SVGS[slug]}</span>;
  }

  if (!src || failedSrc === src) {
    return (
      <Layers
        aria-hidden="true"
        className={cn("h-4 w-4 shrink-0 text-muted-foreground", className)}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={cn(
        "h-4 w-4 shrink-0 object-contain",
        invertInDark && "dark:invert",
        className
      )}
    />
  );
}
