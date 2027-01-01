import Link from "next/link";
import { ArrowRight, Award, Trophy } from "lucide-react";
import { getCertificates } from "@/actions/certificates";
import { getPublicProjects } from "@/actions/projects";
import { FadeIn } from "@/components/animation/fade-in";
import { ProjectCard } from "@/components/projects/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDictionary, translateCertificateCategory } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { translateBatch } from "@/lib/translate";

function formatShortDate(date: Date, locale: "en" | "id") {
  return new Date(date).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
    month: "short",
    year: "numeric",
  });
}

export async function ShowcaseSection() {
  const [rawProjects, allProjects, rawCerts, rawComps, locale] = await Promise.all([
    getPublicProjects({ featuredOnly: true, limit: 3 }),
    getPublicProjects(),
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
    getServerLocale(),
  ]);
  const totalProjectsCount = allProjects.length;
  const t = getDictionary(locale);

  const textsToTranslate = [
    ...rawProjects.flatMap((p) => [p.title, p.description]),
    ...rawCerts.map((c) => c.title),
    ...rawComps.map((c) => c.title),
  ];
  const translated = await translateBatch(textsToTranslate, locale);
  let cursor = 0;
  const featuredProjects = rawProjects.map((p) => ({
    ...p,
    title: translated[cursor++] || p.title,
    description: translated[cursor++] || p.description,
  }));
  const certifications = rawCerts.map((c) => ({
    ...c,
    title: translated[cursor++] || c.title,
  }));
  const competitions = rawComps.map((c) => ({
    ...c,
    title: translated[cursor++] || c.title,
  }));

  const hasAnyShowcase =
    featuredProjects.length > 0 ||
    certifications.length > 0 ||
    competitions.length > 0;

  if (!hasAnyShowcase) {
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-2xl border border-dashed bg-muted/20 p-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight">
            {t.home.showcaseTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            {t.home.showcaseSubtitle}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline" size="sm">
              <Link href="/projects">{t.home.showcaseViewAllProjects}</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/about#certificates">{t.home.showcaseViewAllCerts}</Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="container mx-auto space-y-16 px-4 py-16">
      {featuredProjects.length > 0 && (
        <section className="space-y-8">
          <SectionHeading
            title={t.home.showcaseProjectsTitle}
            subtitle={t.home.showcaseSubtitle}
            action={
              <Button asChild variant="outline" size="sm" className="group">
                <Link href="/projects">
                  {t.home.showcaseViewAllProjects} ({totalProjectsCount})
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </Button>
            }
          />

          <FadeIn>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} featured />
              ))}
            </div>
          </FadeIn>
        </section>
      )}

      {(certifications.length > 0 || competitions.length > 0) && (
        <FadeIn delay={0.08}>
          <div className="grid gap-10 lg:grid-cols-2">
          {certifications.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <h2 className="text-2xl font-bold tracking-tight">
                    {t.home.showcaseCertsHeading}
                  </h2>
                </div>
                <Button asChild variant="ghost" size="sm" className="group">
                  <Link href="/about?certCategory=Sertifikasi#certificates">
                    {t.home.showcaseViewAll} <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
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
                        {cert.issuer} • {formatShortDate(cert.issuedAt, locale)}
                      </p>
                    </div>
                    <Badge variant="secondary">
                      {translateCertificateCategory(cert.category, locale)}
                    </Badge>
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
                    {t.home.showcaseCompsHeading}
                  </h2>
                </div>
                <Button asChild variant="ghost" size="sm" className="group">
                  <Link href="/about?certCategory=Lomba#certificates">
                    {t.home.showcaseViewAll} <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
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
                        {cert.issuer} • {formatShortDate(cert.issuedAt, locale)}
                      </p>
                    </div>
                    <Badge variant="secondary">
                      {translateCertificateCategory(cert.category, locale)}
                    </Badge>
                  </Link>
                ))}
              </div>
            </section>
          )}
          </div>
        </FadeIn>
      )}
    </div>
  );
}
