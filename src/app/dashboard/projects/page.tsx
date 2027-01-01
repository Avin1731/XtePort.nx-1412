import Link from "next/link";
import { ExternalLink, Eye, Trash2 } from "lucide-react";
import { deleteProject, getPublicProjects } from "@/actions/projects";
import { getSemesters } from "@/actions/semesters";
import { ProjectEditButton } from "@/components/dashboard/project-edit-button";
import { ProjectForm } from "@/components/dashboard/project-form";
import { SemesterManager } from "@/components/dashboard/semester-manager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function ProjectsPage() {
  const [allProjects, allSemesters] = await Promise.all([
    getPublicProjects(),
    getSemesters(),
  ]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Projects Manager
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage portfolio builds, categories, and semester timelines.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0 space-y-6">
          <ProjectForm semesters={allSemesters} />
          <SemesterManager semesters={allSemesters} />
        </div>

        <div className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold tabular-nums">
            Existing Projects ({allProjects.length})
          </h2>
          {allProjects.length === 0 ? (
            <p className="rounded-xl border border-dashed bg-muted/20 p-6 text-center text-sm text-muted-foreground">
              No projects yet.
            </p>
          ) : (
            allProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col gap-2 rounded-xl border border-border/80 bg-card p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="break-words font-semibold">{project.title}</h3>
                      <Badge variant="secondary">{project.category}</Badge>
                      {project.isFeatured && (
                        <Badge variant="default">
                          Featured{project.featuredOrder ? ` #${project.featuredOrder}` : ""}
                        </Badge>
                      )}
                      {project.semesters.map((sem) => (
                        <Badge key={sem.id} variant="outline">
                          {sem.label}
                        </Badge>
                      ))}
                    </div>
                    <p className="line-clamp-2 text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 text-muted-foreground hover:text-foreground"
                    >
                      <Link
                        href={`/projects/${project.id}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Preview ${project.title}`}
                        title="Preview detail page"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                    <ProjectEditButton
                      project={project}
                      semesters={allSemesters}
                    />
                    <form action={deleteProject.bind(null, project.id)}>
                      <Button
                        variant="ghost"
                        size="icon"
                        type="submit"
                        aria-label={`Delete ${project.title}`}
                        title="Delete project"
                        className="h-9 w-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </form>
                  </div>
                </div>

                <div className="mt-1 flex flex-wrap gap-3 text-xs text-primary">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center hover:underline"
                    >
                      Live Demo <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  )}
                  {project.repos.map((repo, idx) => (
                    <a
                      key={`${project.id}-repo-${idx}`}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center hover:underline"
                    >
                      {repo.label} <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
