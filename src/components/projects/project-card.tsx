"use client";

import Link from "next/link";
import { BookOpen, Calendar, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { GithubIcon } from "@/components/icons/brand-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { translateProjectCategory } from "@/lib/i18n";

export interface PublicProjectItem {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string | null;
  demoUrl: string | null;
  techStack: string | null;
  isFeatured: boolean;
  semesters: Array<{ id: string; number: number; label: string }>;
  periods: Array<{ startDate: Date; endDate: Date | null }>;
  repos: Array<{ label: string; url: string }>;
  relatedPosts: Array<{ slug: string; title: string }>;
}

function formatMonthYear(value: Date) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function formatPeriodLabel(period: { startDate: Date; endDate: Date | null }) {
  const start = formatMonthYear(period.startDate);
  if (!period.endDate) return start;
  const end = formatMonthYear(period.endDate);
  return start === end ? start : `${start} – ${end}`;
}

export function ProjectCard({
  project,
  featured = false,
}: {
  project: PublicProjectItem;
  featured?: boolean;
}) {
  const { locale, t } = useLanguage();
  const techItems =
    project.techStack
      ?.split(",")
      .map((item) => item.trim())
      .filter(Boolean) ?? [];

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border/90 bg-card shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md">
      <Link
        href={`/projects/${project.id}`}
        aria-label={`View ${project.title} details`}
        className="relative block aspect-video w-full overflow-hidden border-b border-border/70 bg-muted/40"
      >
        {project.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.imageUrl}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
            No preview image
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {featured && (
            <Badge className="shadow-sm">{t.projects.featuredBadge}</Badge>
          )}
          <Badge variant="secondary" className="shadow-sm">
            {translateProjectCategory(project.category, locale)}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Link
              href={`/projects/${project.id}`}
              className="block transition-colors hover:text-primary"
            >
              <h3 className="text-xl font-bold leading-tight">{project.title}</h3>
            </Link>
            <p className="line-clamp-3 text-sm text-muted-foreground">
              {project.description}
            </p>
          </div>

          {(project.semesters.length > 0 || project.periods.length > 0) && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              {project.semesters.map((sem) => (
                <Badge key={sem.id} variant="outline" className="text-[11px]">
                  {sem.label}
                </Badge>
              ))}
              {project.periods.map((period, idx) => (
                <span
                  key={`${project.id}-period-${idx}`}
                  className="inline-flex items-center gap-1"
                >
                  <Calendar className="h-3 w-3" />
                  {formatPeriodLabel(period)}
                </span>
              ))}
            </div>
          )}

          {techItems.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {techItems.slice(0, 5).map((tech) => (
                <Badge
                  key={`${project.id}-${tech}`}
                  variant="secondary"
                  className="text-xs"
                >
                  {tech}
                </Badge>
              ))}
              {techItems.length > 5 && (
                <Badge
                  variant="outline"
                  className="text-xs tabular-nums"
                  title={techItems.slice(5).join(", ")}
                >
                  +{techItems.length - 5}
                </Badge>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <Button asChild variant="secondary" size="sm">
            <Link href={`/projects/${project.id}`}>
              {t.projects.viewDetails}
            </Link>
          </Button>

          {project.demoUrl && (
            <Button asChild size="sm">
              <Link
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </Button>
          )}

          {project.repos.map((repo, idx) => (
            <Button
              key={`${project.id}-repo-${idx}`}
              asChild
              variant="outline"
              size="sm"
            >
              <Link
                href={repo.url}
                target="_blank"
                rel="noreferrer noopener"
              >
                {repo.label}
                <GithubIcon className="h-3.5 w-3.5" />
              </Link>
            </Button>
          ))}

          {project.relatedPosts.length === 1 && (
            <Button asChild variant="secondary" size="sm">
              <Link href={`/blog/${project.relatedPosts[0].slug}`}>
                <BookOpen className="h-3.5 w-3.5" />
                Read Story
              </Link>
            </Button>
          )}

          {project.relatedPosts.length > 1 &&
            project.relatedPosts.map((post) => (
              <Button
                key={post.slug}
                asChild
                variant="secondary"
                size="sm"
              >
                <Link href={`/blog/${post.slug}`}>
                  <BookOpen className="h-3.5 w-3.5" />
                  Read Story: {post.title}
                </Link>
              </Button>
            ))}

          {!project.demoUrl &&
            project.repos.length === 0 &&
            project.relatedPosts.length === 0 && (
              <p className="text-xs text-muted-foreground">
                No public links available yet.
              </p>
            )}
        </div>
      </div>
    </article>
  );
}
