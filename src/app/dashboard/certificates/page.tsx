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
      <div className="flex items-center gap-2">
        <Award className="h-7 w-7 text-primary" />
        <h2 className="text-3xl font-bold tracking-tight">
          Certificates &amp; Awards
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <CertificateForm
            projects={projects.map((p) => ({ id: p.id, title: p.title }))}
            posts={allPosts}
          />
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            Existing Certificates ({certs.length})
          </h3>
          {certs.length === 0 ? (
            <p className="text-muted-foreground">No certificates yet.</p>
          ) : (
            certs.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col gap-2 rounded-lg border bg-card p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold">{cert.title}</h4>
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

                  <form action={deleteCertificateAction.bind(null, cert.id)}>
                    <Button variant="destructive" size="icon" type="submit">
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
