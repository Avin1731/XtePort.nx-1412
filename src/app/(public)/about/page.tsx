import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import Link from "next/link";
import { BriefcaseBusiness, ExternalLink, MapPin, UserRound } from "lucide-react";

import { getCertificates } from "@/actions/certificates";
import { getPublicProfileData } from "@/actions/profile";
import { CertificatesGallery } from "@/components/about/certificates-gallery";
import { GitHubActivityWidget } from "@/components/about/github-activity-widget";
import { FadeIn } from "@/components/animation/fade-in";
import { SocialLinks } from "@/components/layout/social-links";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getGitHubActivity } from "@/lib/github";
import { getDictionary } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { translateBatch } from "@/lib/translate";

export const dynamic = "force-dynamic";

const getCachedGitHubActivity = unstable_cache(
  async () => getGitHubActivity(6),
  ["about-github-activity-6"],
  { revalidate: 300 }
);

function formatMonthYear(dateValue: Date | null, locale: "en" | "id") {
  if (!dateValue) return getDictionary(locale).about.present;

  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    month: "short",
    year: "numeric",
  }).format(dateValue);
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPublicProfileData();
  const name = data.profile?.fullName || "Avin";
  const headline =
    data.profile?.headline ||
    "Get to know the profile, journey, and work experience behind A-1412.";

  return {
    title: "About",
    description: headline,
    openGraph: {
      title: `About ${name} | A-1412`,
      description: headline,
      url: "/about",
      ...(data.profile?.avatarUrl ? { images: [data.profile.avatarUrl] } : {}),
    },
  };
}

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<{ certCategory?: string }>;
}) {
  const [data, rawCertificates, rawGithubActivity, params, locale] = await Promise.all([
    getPublicProfileData(),
    getCertificates(),
    getCachedGitHubActivity(),
    searchParams,
    getServerLocale(),
  ]);
  const t = getDictionary(locale);

  const displayName = data.profile?.fullName || "A-1412";
  const rawHeadline =
    data.profile?.headline ||
    "Building web experiences with reliable architecture.";
  const rawBio =
    data.profile?.bio ||
    "This profile is being prepared. Please check back soon for full timeline and career details.";

  const batchInputs = [
    rawHeadline,
    rawBio,
    ...data.experiences.flatMap((exp) => [exp.role, exp.description ?? ""]),
    ...rawCertificates.map((cert) => cert.title),
    ...rawGithubActivity.accounts.flatMap((acc) =>
      acc.updatedRepos.map((repo) => repo.description ?? "")
    ),
  ];
  const translated = await translateBatch(batchInputs, locale);
  let cursor = 0;
  const headline = translated[cursor++] || rawHeadline;
  const bio = translated[cursor++] || rawBio;
  const experiences = data.experiences.map((exp) => ({
    ...exp,
    role: translated[cursor++] || exp.role,
    description: (translated[cursor++] || exp.description) ?? null,
  }));
  const certificates = rawCertificates.map((cert) => ({
    ...cert,
    title: translated[cursor++] || cert.title,
  }));
  const githubActivity = {
    ...rawGithubActivity,
    accounts: rawGithubActivity.accounts.map((acc) => ({
      ...acc,
      updatedRepos: acc.updatedRepos.map((repo) => {
        const desc = translated[cursor++];
        return {
          ...repo,
          description: repo.description ? desc || repo.description : null,
        };
      }),
    })),
  };

  return (
    <div className="container mx-auto max-w-5xl space-y-10 px-4 py-12">
      <FadeIn immediate>
        <header className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <div className="relative h-28 w-28 overflow-hidden rounded-full border bg-muted/30">
            {data.profile?.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.profile.avatarUrl} alt={`${displayName} avatar`} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                <UserRound className="h-10 w-10" />
              </div>
            )}
          </div>

          <div className="flex-1 space-y-3">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{displayName}</h1>
            <p className="text-lg text-muted-foreground">{headline}</p>

            <div className="flex flex-wrap items-center gap-2">
              {data.profile?.location && (
                <Badge variant="secondary" className="gap-1 px-3 py-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {data.profile.location}
                </Badge>
              )}

              {data.profile?.cvUrl && (
                <Button asChild size="sm" variant="outline">
                  <Link href={data.profile.cvUrl} target="_blank" rel="noreferrer noopener">
                    View CV
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>

        <p className="mt-6 whitespace-pre-wrap text-base leading-relaxed text-muted-foreground">{bio}</p>

        <SocialLinks className="mt-5 border-t pt-4" />
      </header>
      </FadeIn>

      <FadeIn>
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <BriefcaseBusiness className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-semibold tracking-tight">
            {t.about.experienceTitle}
          </h2>
        </div>

        {experiences.length === 0 ? (
          <div className="rounded-xl border border-dashed bg-muted/20 p-8 text-center">
            <p className="text-muted-foreground">{t.about.experienceEmpty}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {experiences.map((item) => (
              <article key={item.id} className="rounded-xl border bg-card p-5 shadow-sm">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold">{item.role}</h3>
                    <p className="font-medium text-muted-foreground">{item.company}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {item.isCurrent && <Badge>Current</Badge>}
                    <Badge variant="outline">
                      {formatMonthYear(item.startDate, locale)} -{" "}
                      {item.isCurrent
                        ? t.about.present
                        : formatMonthYear(item.endDate, locale)}
                    </Badge>
                  </div>
                </div>

                {item.description && (
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
      </FadeIn>

      <FadeIn>
        <CertificatesGallery
          certificates={certificates}
          initialCategory={params.certCategory}
        />
      </FadeIn>

      <FadeIn>
        <GitHubActivityWidget initialData={githubActivity} />
      </FadeIn>
    </div>
  );
}
