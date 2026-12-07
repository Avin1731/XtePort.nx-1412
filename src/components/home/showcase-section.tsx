import Link from "next/link";
import { ArrowRight, Award, Trophy } from "lucide-react";
import { getCertificates } from "@/actions/certificates";
import { getPublicProjects } from "@/actions/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function formatShortDate(date: Date) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export async function ShowcaseSection() {
  const [featuredProjects, certifications, competitions] = await Promise.all([
    getPublicProjects({ featuredOnly: true, limit: 3 }),
    getCertificates({
      category: "Sertifikasi",
      featuredOnly: true,
      limit: 3,
    }),
    getCertificates({
      category: "Lomba",
      featuredOnly: true,
      limit: 3,
    }),
  ]);

  const hasAnyShowcase =
    featuredProjects.length > 0 ||
    certifications.length > 0 ||
    competitions.length > 0;

  if (!hasAnyShowcase) {
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-2xl border border-dashed bg-muted/20 p-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight">
            Featured Projects &amp; Achievements
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Mark projects, certifications, or competitions as featured in the
            admin dashboard to curate your homepage showcase.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline" size="sm">
              <Link href="/projects">Browse Projects</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/about#certificates">View Certificates</Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="container mx-auto space-y-16 px-4 py-16">
      {featuredProjects.length > 0 && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Featured Projects
              </h2>
              <p className="mt-1 text-muted-foreground">
                Selected builds curated from recent semesters and competitions.
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/projects">
                View All Projects <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>
        </section>
      )}

      {(certifications.length > 0 || competitions.length > 0) && (
        <div className="grid gap-10 lg:grid-cols-2">
          {certifications.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <h2 className="text-2xl font-bold tracking-tight">
                    Certifications
                  </h2>
                </div>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/about?certCategory=Sertifikasi#certificates">
                    View All <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-3">
                {certifications.map((cert) => (
                  <Link
                    key={cert.id}
                    href="/about?certCategory=Sertifikasi#certificates"
                    className="flex items-center justify-between gap-4 rounded-xl border bg-card p-4 shadow-sm transition hover:border-primary/40"
                  >
                    <div className="space-y-1">
                      <h3 className="font-semibold">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {cert.issuer} • {formatShortDate(cert.issuedAt)}
                      </p>
                    </div>
                    <Badge variant="secondary">{cert.category}</Badge>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {competitions.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  <h2 className="text-2xl font-bold tracking-tight">
                    Competitions
                  </h2>
                </div>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/about?certCategory=Lomba#certificates">
                    View All <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-3">
                {competitions.map((cert) => (
                  <Link
                    key={cert.id}
                    href="/about?certCategory=Lomba#certificates"
                    className="flex items-center justify-between gap-4 rounded-xl border bg-card p-4 shadow-sm transition hover:border-primary/40"
                  >
                    <div className="space-y-1">
                      <h3 className="font-semibold">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {cert.issuer} • {formatShortDate(cert.issuedAt)}
                      </p>
                    </div>
                    <Badge variant="secondary">{cert.category}</Badge>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
