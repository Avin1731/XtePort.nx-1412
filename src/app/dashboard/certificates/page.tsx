import { desc } from "drizzle-orm";
import { Award, ExternalLink, Trash2 } from "lucide-react";
import { deleteCertificateAction, getCertificates } from "@/actions/certificates";
import { getPublicProjects } from "@/actions/projects";
import { CertificateForm } from "@/components/dashboard/certificate-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { posts } from "@/db/schema";

export default async function DashboardCertificatesPage() {
  const [certs, projects, allPosts] = await Promise.all([
    getCertificates(),
    getPublicProjects(),
    db
      .select({ id: posts.id, title: posts.title })
      .from(posts)
      .orderBy(desc(posts.createdAt)),
  ]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Award className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Certificates &amp; Awards
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Manage certifications, competition milestones, and linked stories.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <CertificateForm
            projects={projects.map((p) => ({ id: p.id, title: p.title }))}
            posts={allPosts}
          />
        </div>

        <div className="min-w-0 space-y-4">
          <h2 className="text-lg font-semibold tabular-nums">
            Existing Certificates ({certs.length})
          </h2>
          {certs.length === 0 ? (
            <p className="rounded-xl border border-dashed bg-muted/20 p-6 text-center text-sm text-muted-foreground">
              No certificates yet.
            </p>
          ) : (
            certs.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col gap-2 rounded-xl border border-border/80 bg-card p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="break-words font-semibold">{cert.title}</h3>
                      <Badge variant="secondary">{cert.category}</Badge>
                      {cert.isFeatured && <Badge>Featured</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {cert.issuer} •{" "}
                      {new Date(cert.issuedAt).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                    {cert.project && (
                      <p className="text-xs text-muted-foreground">
                        Project: {cert.project.title}
                      </p>
                    )}
                    {cert.post && (
                      <p className="text-xs text-muted-foreground">
                        Story: {cert.post.title}
                      </p>
                    )}
                  </div>

                  <form action={deleteCertificateAction.bind(null, cert.id)} className="shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      type="submit"
                      aria-label={`Delete ${cert.title}`}
                      title="Delete certificate"
                      className="h-9 w-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </form>
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center text-xs text-primary hover:underline"
                  >
                    Verify Credential <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
