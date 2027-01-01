import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { getProjectById, getPublicProjects } from "@/actions/projects";
import { FadeIn } from "@/components/animation/fade-in";
import { GithubIcon } from "@/components/icons/brand-icons";
import { TechLogo } from "@/components/tech/tech-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDictionary, translateProjectCategory } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { translateBatch } from "@/lib/translate";

function formatMonthYear(value: Date, locale: "en" | "id") {
  return new Date(value).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
    month: "short",
    year: "numeric",
  });
}

function formatPeriodLabel(
  period: { startDate: Date; endDate: Date | null },
  locale: "en" | "id"
) {
  const start = formatMonthYear(period.startDate, locale);
  if (!period.endDate) return start;
  const end = formatMonthYear(period.endDate, locale);
  return start === end ? start : `${start} - ${end}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | A-1412`,
      description: project.description,
      url: `/projects/${project.id}`,
      ...(project.imageUrl ? { images: [project.imageUrl] } : {}),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [allProjects, fallbackProject, locale] = await Promise.all([
    getPublicProjects(),
    getProjectById(id),
    getServerLocale(),
  ]);

  const rawIndex = allProjects.findIndex((p) => p.id === id);
  const rawProject = rawIndex >= 0 ? allProjects[rawIndex] : fallbackProject;

  if (!rawProject) {
    notFound();
  }

  const t = getDictionary(locale);
  const projectIndex = rawIndex >= 0 ? rawIndex + 1 : 1;
  const totalProjects = Math.max(allProjects.length, 1);
  const nextProject =
    allProjects.length > 1 && rawIndex >= 0
      ? allProjects[(rawIndex + 1) % allProjects.length]
      : null;

  const translated = await translateBatch(
    [
      rawProject.title,
      rawProject.description,
      nextProject?.title ?? "",
      ...rawProject.relatedPosts.map((post) => post.title),
    ],
    locale
  );

  let cursor = 0;
  const title = translated[cursor++] || rawProject.title;
  const description = translated[cursor++] || rawProject.description;
  const nextProjectTitle = translated[cursor++] || nextProject?.title || "";
  const relatedPosts = rawProject.relatedPosts.map((post) => ({
    ...post,
    title: translated[cursor++] || post.title,
  }));

  const techItems =
    rawProject.techStack
      ?.split(",")
      .map((item) => item.trim())
      .filter(Boolean) ?? [];

  const indexLabel = t.projects.projectIndexOf
    .replace("{index}", String(projectIndex).padStart(2, "0"))
    .replace("{total}", String(totalProjects).padStart(2, "0"));

  return (
    <article className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
      <div className="grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-10">
        {/* Left Sticky Metadata Sidebar */}
        <FadeIn immediate>
          <aside className="space-y-6 rounded-2xl border border-border/90 bg-muted/45 p-6 lg:sticky lg:top-24">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider tabular-nums text-muted-foreground">
                {indexLabel}
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {title}
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <Badge variant="secondary">
                {translateProjectCategory(rawProject.category, locale)}
              </Badge>
              {rawProject.isFeatured && (
                <Badge>{t.projects.featuredBadge}</Badge>
              )}
              {rawProject.semesters.map((sem) => (
                <Badge key={sem.id} variant="outline">
                  {sem.label}
                </Badge>
              ))}
            </div>

            {rawProject.periods.length > 0 && (
              <div className="space-y-1.5 border-t border-border/70 pt-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.projects.timelineTitle}
                </h2>
                <div className="space-y-1">
                  {rawProject.periods.map((period, idx) => (
                    <p
                      key={`${rawProject.id}-period-${idx}`}
                      className="flex items-center gap-2 text-sm tabular-nums text-foreground"
                    >
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      <span>{formatPeriodLabel(period, locale)}</span>
                    </p>
                  ))}
                </div>
              </div>
            )}

            {(rawProject.demoUrl || rawProject.repos.length > 0) && (
              <div className="space-y-2.5 border-t border-border/70 pt-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.projects.linksTitle}
                </h2>
                <div className="flex flex-col gap-2">
                  {rawProject.demoUrl && (
                    <Button asChild size="sm" className="w-full justify-between">
                      <Link
                        href={rawProject.demoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        <span>{t.projects.liveDemo}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  )}
                  {rawProject.repos.map((repo, idx) => (
                    <Button
                      key={`${rawProject.id}-repo-${idx}`}
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full justify-between bg-background"
                    >
                      <Link
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        <span className="truncate">{repo.label}</span>
                        <GithubIcon className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </FadeIn>

        {/* Right Main Content Column */}
        <div className="min-w-0 space-y-12">
          {/* Hero Preview */}
          <FadeIn immediate delay={0.06}>
            <figure className="overflow-hidden rounded-2xl border border-border/90 bg-card shadow-xs">
              <div className="aspect-video w-full bg-muted/40">
                {rawProject.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={rawProject.imageUrl}
                    alt={`${title} preview`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                    No preview image
                  </div>
                )}
              </div>
            </figure>
          </FadeIn>

          {/* Draft Notice */}
          <div className="rounded-xl border border-dashed border-border bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
            {t.projects.placeholderNotice}
          </div>

          {/* Problem & Solution */}
          <section className="space-y-6">
            <SectionHeading
              title={`${t.projects.problemTitle} & ${t.projects.solutionTitle}`}
            />
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2 rounded-xl border border-border/90 bg-card p-5 shadow-xs">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.projects.problemTitle}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {t.projects.problemPlaceholder}
                </p>
              </div>
              <div className="space-y-2 rounded-xl border border-border/90 bg-card p-5 shadow-xs">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.projects.solutionTitle}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {t.projects.solutionPlaceholder}
                </p>
              </div>
            </div>
          </section>

          {/* Key Features (Placeholder Structure) */}
          <section className="space-y-6">
            <SectionHeading title={t.projects.featuresTitle} />
            <div className="grid gap-4 sm:grid-cols-2">
              {t.projects.featurePlaceholders.map((feature) => (
                <div
                  key={feature.title}
                  className="space-y-1.5 rounded-xl border border-border/90 bg-card p-5 shadow-xs"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Tech Stack */}
          {techItems.length > 0 && (
            <section className="space-y-6">
              <SectionHeading title={t.projects.techTitle} />
              <div className="grid gap-3 sm:grid-cols-2">
                {techItems.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-3 rounded-xl border border-border/90 bg-card p-4 shadow-xs"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <TechLogo name={tech} className="h-4 w-4" />
                    </div>
                    <span className="truncate text-sm font-semibold text-foreground">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related Blog Stories */}
          {relatedPosts.length > 0 && (
            <section className="space-y-6">
              <SectionHeading title={t.projects.relatedStoriesTitle} />
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border/90 bg-card p-4 shadow-xs transition-colors hover:border-primary/40 hover:bg-muted/40"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-foreground">
                      <BookOpen className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate">{post.title}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Bottom Project Navigation */}
          <nav
            aria-label="Project navigation"
            className="flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              <span>{t.projects.backToProjects}</span>
            </Link>

            {nextProject && nextProject.id !== rawProject.id && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                <span className="truncate">
                  {t.projects.nextProject}: {nextProjectTitle}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
