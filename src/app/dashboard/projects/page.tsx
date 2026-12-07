import { Trash2, ExternalLink } from "lucide-react";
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
      <h2 className="text-3xl font-bold tracking-tight">Projects Manager</h2>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Kolom Kiri: Project Form & Master Semesters */}
        <div className="space-y-6">
          <ProjectForm semesters={allSemesters} />
          <SemesterManager semesters={allSemesters} />
        </div>

        {/* Kolom Kanan: List Project */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            Existing Projects ({allProjects.length})
          </h3>
          {allProjects.length === 0 ? (
            <p className="text-muted-foreground">No projects yet.</p>
          ) : (
            allProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col gap-2 rounded-lg border bg-card p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold">{project.title}</h4>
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
                  <div className="flex items-center gap-1.5">
                    <ProjectEditButton
                      project={project}
                      semesters={allSemesters}
                    />
                    <form action={deleteProject.bind(null, project.id)}>
                      <Button variant="destructive" size="icon" type="submit">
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
