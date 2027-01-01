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
  const { src, invertInDark } = resolveTechIconSource(name, iconName);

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
