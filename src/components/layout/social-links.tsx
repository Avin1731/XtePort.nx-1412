import Link from "next/link";
import { Mail } from "lucide-react";
import {
  DiscordIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  ThreadsIcon,
} from "@/components/icons/brand-icons";
import { SOCIAL_LINKS, type SocialPlatform } from "@/lib/socials";
import { cn } from "@/lib/utils";

function renderSocialIcon(platform: SocialPlatform, className: string) {
  switch (platform) {
    case "github":
      return <GithubIcon className={className} />;
    case "linkedin":
      return <LinkedinIcon className={className} />;
    case "threads":
      return <ThreadsIcon className={className} />;
    case "instagram":
      return <InstagramIcon className={className} />;
    case "discord":
      return <DiscordIcon className={className} />;
    case "email":
      return <Mail className={className} />;
  }
}

export function SocialLinks({
  size = "md",
  className,
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const iconClass = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-4 text-muted-foreground",
        className
      )}
    >
      {SOCIAL_LINKS.filter((item) => item.id !== "github-secondary").map(
        (item) => (
          <Link
            key={item.id}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer noopener" : undefined}
            aria-label={item.label}
            title={item.label}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md p-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:text-primary active:scale-95"
          >
            {renderSocialIcon(item.platform, iconClass)}
            <span className="sr-only">{item.label}</span>
          </Link>
        )
      )}
    </div>
  );
}
