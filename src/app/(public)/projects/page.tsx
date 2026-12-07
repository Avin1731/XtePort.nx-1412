import type { Metadata } from "next";
import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { getPublicProjects } from "@/actions/projects";
import { getSemesters } from "@/actions/semesters";
import { FadeIn } from "@/components/animation/fade-in";
import { ProjectCard } from "@/components/projects/project-card";
import { ContentSearchForm } from "@/components/search/content-search-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PROJECT_CATEGORIES,
  isProjectCategory,
} from "@/lib/portfolio-validation";
import { getDictionary, translateProjectCategory } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { translateBatch } from "@/lib/translate";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Collection of builds, experiments, competition works, and production applications from A-1412.",
  openGraph: {
    title: "Projects",
    description:
      "Collection of builds, experiments, competition works, and production applications from A-1412.",
    url: "/projects",
  },
};

function buildProjectsHref(filters: {
  category?: string;
  semester?: number;
  q?: string;
}) {
  const params = new URLSearchParams();
  if (filters.category) params.set("category", filters.category);
  if (filters.semester) params.set("semester", String(filters.semester));
  if (filters.q) params.set("q", filters.q);
  const qs = params.toString();
  return qs ? `/projects?${qs}` : "/projects";
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; semester?: string; q?: string }>;
}) {
  const params = await searchParams;
  const rawCategory = params.category?.trim();
  const currentCategory =
    rawCategory && isProjectCategory(rawCategory) ? rawCategory : undefined;
  const parsedSemester = params.semester ? Number(params.semester) : undefined;
  const currentSemester =
    parsedSemester && Number.isInteger(parsedSemester) && parsedSemester >= 1
      ? parsedSemester
      : undefined;
  const currentQuery = params.q?.trim() ?? "";

  const [rawProjects, semesters, locale] = await Promise.all([
    getPublicProjects({
      category: currentCategory,
      semester: currentSemester,
      q: currentQuery || undefined,
    }),
    getSemesters(),
    getServerLocale(),
  ]);
  const t = getDictionary(locale);

  const translated = await translateBatch(
    rawProjects.flatMap((p) => [p.title, p.description]),
    locale
  );
  let cursor = 0;
  const projects = rawProjects.map((p) => ({
    ...p,
    title: translated[cursor++] || p.title,
    description: translated[cursor++] || p.description,
  }));

  const hasFilters = Boolean(currentCategory || currentSemester || currentQuery);
  const featuredProjects = hasFilters
    ? []
    : projects.filter((project) => Boolean(project.isFeatured));
  const regularProjects = hasFilters
    ? projects
    : projects.filter((project) => !project.isFeatured);

  return (
    <div className="container mx-auto max-w-6xl space-y-10 px-4 py-12">
      <FadeIn immediate>
      <header className="space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          {t.projects.title}
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          {t.projects.subtitle}
        </p>

        <div className="mx-auto w-full max-w-2xl pt-2">
          <ContentSearchForm
            actionPath="/projects"
            query={currentQuery}
            placeholder={t.projects.searchPlaceholder}
            hiddenParams={{
              category: currentCategory,
              semester: currentSemester ? String(currentSemester) : undefined,
            }}
            clearHref={buildProjectsHref({
              category: currentCategory,
              semester: currentSemester,
            })}
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <Button
            asChild
            size="sm"
            variant={!currentCategory ? "default" : "outline"}
          >
            <Link
              href={buildProjectsHref({
                semester: currentSemester,
                q: currentQuery || undefined,
              })}
            >
              {t.projects.allCategories}
            </Link>
          </Button>
          {PROJECT_CATEGORIES.map((category) => (
            <Button
              key={category}
              asChild
              size="sm"
              variant={currentCategory === category ? "default" : "outline"}
            >
              <Link
                href={buildProjectsHref({
                  category,
                  semester: currentSemester,
                  q: currentQuery || undefined,
                })}
              >
                {translateProjectCategory(category, locale)}
              </Link>
            </Button>
          ))}
        </div>

        {/* Semester Filter Pills */}
        {semesters.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <Button
              asChild
              size="sm"
              variant={!currentSemester ? "secondary" : "ghost"}
            >
              <Link
                href={buildProjectsHref({
                  category: currentCategory,
                  q: currentQuery || undefined,
                })}
              >
                {t.projects.allSemesters}
              </Link>
            </Button>
            {semesters.map((sem) => (
              <Button
                key={sem.id}
                asChild
                size="sm"
                variant={currentSemester === sem.number ? "secondary" : "ghost"}
              >
                <Link
                  href={buildProjectsHref({
                    category: currentCategory,
                    semester: sem.number,
                    q: currentQuery || undefined,
                  })}
                >
                  {sem.label}
                </Link>
              </Button>
            ))}
          </div>
        )}

        <p className="text-sm text-muted-foreground">
          Found {projects.length} project{projects.length === 1 ? "" : "s"}
          {currentCategory ? ` in ${currentCategory}` : ""}
          {currentSemester ? ` • Semester ${currentSemester}` : ""}
          {currentQuery ? ` for "${currentQuery}"` : ""}.
        </p>
      </header>
      </FadeIn>

      {projects.length === 0 ? (
        <section className="rounded-xl border border-dashed bg-muted/20 py-16 text-center">
          <div className="mx-auto flex max-w-sm flex-col items-center gap-3">
            <FolderOpen className="h-8 w-8 text-muted-foreground" />
            <h2 className="text-xl font-semibold">
              {hasFilters ? "No matching projects" : "No projects yet"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {hasFilters
                ? "Try clearing filters or another keyword to view all projects."
                : "Projects will appear here as soon as they are published from dashboard."}
            </p>

            {hasFilters && (
              <Button asChild variant="outline" size="sm" className="mt-1">
                <Link href="/projects">Reset filters</Link>
              </Button>
            )}
          </div>
        </section>
      ) : (
        <>
          {featuredProjects.length > 0 && (
            <FadeIn>
            <section className="space-y-5">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Featured Projects
                </h2>
                <Badge variant="outline">{featuredProjects.length}</Badge>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {featuredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} featured />
                ))}
              </div>
            </section>
            </FadeIn>
          )}

          {regularProjects.length > 0 && (
            <FadeIn>
            <section className="space-y-5">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {featuredProjects.length > 0 ? "More Projects" : "All Projects"}
                </h2>
                <Badge variant="outline">{regularProjects.length}</Badge>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {regularProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </section>
            </FadeIn>
          )}
        </>
      )}
    </div>
  );
}
