"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, ExternalLink, FolderGit2, RefreshCw, Star } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { GithubIcon } from "@/components/icons/brand-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { GitHubActivityPayload } from "@/lib/github";
import { cn } from "@/lib/utils";

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-muted",
  1: "bg-emerald-500/25",
  2: "bg-emerald-500/50",
  3: "bg-emerald-500/75",
  4: "bg-emerald-500",
};

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  CSS: "#663399",
  HTML: "#e34c26",
  "Jupyter Notebook": "#DA5B0B",
  PLpgSQL: "#336790",
  Go: "#00ADD8",
  Rust: "#dea584",
  Java: "#b07219",
  "C++": "#f34b7d",
  "C#": "#178600",
  C: "#555555",
  PHP: "#4F5D95",
  Ruby: "#701516",
  Shell: "#89e051",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
  Dart: "#00B4AB",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  SCSS: "#c6538c",
  SQL: "#e38c00",
  TeX: "#3D6117",
  Dockerfile: "#384d54",
};

function getLanguageColor(language: string) {
  return LANGUAGE_COLORS[language] ?? "#8b949e";
}

function formatRelativeOrDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const diffHours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function GitHubActivityWidget({
  initialData,
}: {
  initialData: GitHubActivityPayload;
}) {
  const { t } = useLanguage();
  const [data, setData] = useState<GitHubActivityPayload>(initialData);
  const [selectedUser, setSelectedUser] = useState<string>(
    initialData.accounts[0]?.username ?? "Avin1731"
  );
  const [refreshing, setRefreshing] = useState(false);

  const activeAccount =
    data.accounts.find((acc) => acc.username === selectedUser) ??
    data.accounts[0];
  const displayedRepos = activeAccount?.updatedRepos ?? data.updatedRepos;

  async function handleRefresh() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/github/activity?limit=6", {
        cache: "no-store",
      });
      if (res.ok) {
        const fresh = (await res.json()) as GitHubActivityPayload;
        setData(fresh);
      }
    } catch {
      // Keep existing rendered state on transient network failure
    } finally {
      setRefreshing(false);
    }
  }

  return (
    <section id="github-activity" className="min-w-0 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <GithubIcon className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight">
            {t.about.githubTitle}
          </h2>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={refreshing}
          onClick={handleRefresh}
          className="h-9 cursor-pointer select-none gap-1.5 px-3 text-xs active:scale-[0.98]"
        >
          <RefreshCw
            className={cn("h-3.5 w-3.5", refreshing && "animate-spin")}
          />
          {refreshing ? t.about.githubRefreshing : t.about.githubRefresh}
        </Button>
      </div>

      <div className="min-w-0 max-w-full space-y-6 rounded-2xl border bg-card p-5 shadow-sm md:p-6">
        {/* Accounts Summary & Redirect Links */}
        <div className="border-b pb-4">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {data.accounts.map((acc) => {
              const isActive = acc.username === activeAccount?.username;
              return (
                <div
                  key={acc.username}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl border transition-colors",
                    isActive
                      ? "border-primary/60 bg-primary/5 shadow-xs"
                      : "bg-muted/30 hover:border-primary/30 hover:bg-muted/50"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedUser(acc.username)}
                    aria-pressed={isActive}
                    className="flex min-h-11 flex-1 cursor-pointer select-none flex-wrap items-center gap-x-2 gap-y-1 px-3.5 py-2.5 text-left text-sm active:scale-[0.99]"
                  >
                    <span
                      className={cn(
                        "pointer-events-none select-none font-semibold transition-colors",
                        isActive ? "text-primary" : "text-foreground"
                      )}
                    >
                      @{acc.username}
                    </span>
                    <Badge
                      variant="outline"
                      className="pointer-events-none select-none text-[10px]"
                    >
                      {acc.label}
                    </Badge>
                    {data.available && (
                      <span className="pointer-events-none select-none text-xs text-muted-foreground">
                        {acc.publicRepos} {t.about.githubReposLabel} • {acc.followers}{" "}
                        {t.about.githubFollowersLabel}
                      </span>
                    )}
                  </button>
                  <Link
                    href={acc.profileUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Open ${acc.username} on GitHub`}
                    title={`Open @${acc.username} on GitHub`}
                    className="mr-1.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contribution Heatmap */}
        {activeAccount && activeAccount.contributionWeeks.length > 0 ? (
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>
                {activeAccount.totalContributions ?? 0} {t.about.githubContribSummary}{" "}
                (@{activeAccount.username})
              </span>
              <div className="flex items-center gap-1">
                <span>{t.about.githubLess}</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className={cn("h-2.5 w-2.5 rounded-[2px]", LEVEL_CLASSES[lvl])}
                  />
                ))}
                <span>{t.about.githubMore}</span>
              </div>
            </div>

            <div className="w-full max-w-full overflow-x-auto pb-1">
              <div className="inline-flex gap-[3px]">
                {activeAccount.contributionWeeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.days.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.count} contributions on ${day.date}`}
                        className={cn(
                          "h-2.5 w-2.5 rounded-[2px]",
                          LEVEL_CLASSES[day.level]
                        )}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-dashed bg-muted/20 px-4 py-3 text-xs text-muted-foreground">
            {t.about.githubTokenHint}
          </div>
        )}

        {/* Recently Updated Repositories */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <FolderGit2 className="h-4 w-4 text-primary" />
              <span>{t.about.githubRecentRepos}</span>
            </div>
            {activeAccount && (
              <span className="text-xs text-muted-foreground">
                @{activeAccount.username}
              </span>
            )}
          </div>

          {!data.available || displayedRepos.length === 0 ? (
            <div className="rounded-lg border border-dashed bg-muted/20 p-5 text-center text-sm text-muted-foreground">
              {t.about.githubUnavailable}{" "}
              <Link
                href="https://github.com/Avin1731"
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-primary underline underline-offset-4"
              >
                @Avin1731
              </Link>{" "}
              {t.about.githubOr}{" "}
              <Link
                href="https://github.com/Xte-1412"
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-primary underline underline-offset-4"
              >
                @Xte-1412
              </Link>{" "}
              {t.about.githubOnGithub}
            </div>
          ) : (
            <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2">
              {displayedRepos.map((repo) => (
                <Link
                  key={repo.fullName}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex min-w-0 cursor-pointer flex-col justify-between gap-2 overflow-hidden rounded-xl border bg-background/60 p-4 transition hover:border-primary/40 hover:bg-muted/30"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <span className="min-w-0 flex-1 truncate font-mono text-sm font-semibold text-foreground">
                        {repo.fullName}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                    </div>
                    {repo.description && (
                      <p className="line-clamp-2 text-xs text-muted-foreground">
                        {repo.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted-foreground">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(() => {
                        const tags =
                          repo.languages && repo.languages.length > 0
                            ? repo.languages
                            : repo.language
                              ? [repo.language]
                              : [];
                        const visibleTags = tags.slice(0, 3);
                        const extraCount = tags.length - visibleTags.length;

                        return (
                          <>
                            {visibleTags.map((tag) => (
                              <Badge
                                key={`${repo.fullName}-${tag}`}
                                variant="secondary"
                                className="inline-flex items-center gap-1.5 text-[10px]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-2 w-2 shrink-0 rounded-full"
                                  style={{ backgroundColor: getLanguageColor(tag) }}
                                />
                                {tag}
                              </Badge>
                            ))}
                            {extraCount > 0 && (
                              <Badge
                                variant="outline"
                                className="text-[10px]"
                                title={tags.slice(3).join(", ")}
                              >
                                +{extraCount}
                              </Badge>
                            )}
                          </>
                        );
                      })()}
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {repo.stars}
                        </span>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatRelativeOrDate(repo.pushedAt)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
