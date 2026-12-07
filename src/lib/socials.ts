export const PUBLIC_EMAIL = "avinpaliling2004@gmail.com";

export const GITHUB_ACCOUNTS = [
  {
    username: "Avin1731",
    label: "Primary",
    url: "https://github.com/Avin1731",
  },
  {
    username: "Xte-1412",
    label: "Secondary",
    url: "https://github.com/Xte-1412",
  },
] as const;

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "threads"
  | "instagram"
  | "discord"
  | "email";

export interface SocialLinkItem {
  id: string;
  platform: SocialPlatform;
  label: string;
  href: string;
  external: boolean;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "github-primary",
    platform: "github",
    label: "GitHub (Avin1731)",
    href: "https://github.com/Avin1731",
    external: true,
  },
  {
    id: "linkedin",
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/avinpaliling/",
    external: true,
  },
  {
    id: "email",
    platform: "email",
    label: `Email (${PUBLIC_EMAIL})`,
    href: `mailto:${PUBLIC_EMAIL}`,
    external: false,
  },
  {
    id: "instagram",
    platform: "instagram",
    label: "Instagram (@vinx177)",
    href: "https://www.instagram.com/vinx177/",
    external: true,
  },
  {
    id: "threads",
    platform: "threads",
    label: "Threads (@vinx177)",
    href: "https://www.threads.com/@vinx177",
    external: true,
  },
  {
    id: "discord",
    platform: "discord",
    label: "Discord",
    href: "https://discordapp.com/users/819799820549095464",
    external: true,
  },
  {
    id: "github-secondary",
    platform: "github",
    label: "GitHub (Xte-1412)",
    href: "https://github.com/Xte-1412",
    external: true,
  },
];
