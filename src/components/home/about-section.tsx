import Link from "next/link"
import { BriefcaseBusiness, MapPin } from "lucide-react"

import { getPublicProfileData } from "@/actions/profile"
import { FadeIn } from "@/components/animation/fade-in"
import { Button } from "@/components/ui/button"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"
import { translateBatch } from "@/lib/translate"

function trimBio(bio: string | null | undefined) {
  if (!bio) return ""
  if (bio.length <= 260) return bio
  return `${bio.slice(0, 257)}...`
}

export async function AboutSection() {
  const [data, locale] = await Promise.all([
    getPublicProfileData(),
    getServerLocale(),
  ])
  const t = getDictionary(locale)
  const latestExperience = data.experiences[0]

  const [translatedHeadline, translatedBio, translatedRole] = await translateBatch(
    [
      data.profile?.headline,
      trimBio(data.profile?.bio),
      latestExperience?.role,
    ],
    locale
  )

  const heading = translatedHeadline || data.profile?.headline || t.home.aboutTitle
  const summary = translatedBio || trimBio(data.profile?.bio) || t.home.heroSubtitle
  const roleLabel = translatedRole || latestExperience?.role

  return (
    <section className="overflow-x-hidden border-y border-border/70 bg-muted/45 py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-10 md:flex-row md:items-center">
          <div className="min-w-0 flex-1">
            <FadeIn direction="right">
              <h2 className="mb-4 text-3xl font-bold tracking-tight">
                {heading}
              </h2>
              <p className="mb-6 max-w-[65ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                {summary}
              </p>
              <Button asChild variant="secondary">
                <Link href="/about">{t.home.aboutReadMore}</Link>
              </Button>
            </FadeIn>
          </div>

          <div className="min-w-0 flex-1">
            <FadeIn direction="left" delay={0.12}>
              {data.profile?.avatarUrl ? (
                <div className="relative aspect-video overflow-hidden rounded-xl border bg-background shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={data.profile.avatarUrl}
                    alt={data.profile.fullName || "Profile preview"}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="space-y-4 rounded-xl border border-border/90 bg-card p-6 shadow-xs">
                  <div className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                    <span>{t.home.heroBadge}</span>
                  </div>

                  <div className="grid gap-3 border-t border-border/60 pt-4 text-sm sm:grid-cols-2">
                    {data.profile?.location && (
                      <div className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">
                            {t.home.aboutLocationLabel}
                          </p>
                          <p className="truncate font-medium text-foreground">
                            {data.profile.location}
                          </p>
                        </div>
                      </div>
                    )}

                    {latestExperience && roleLabel && (
                      <div className="flex items-start gap-2.5">
                        <BriefcaseBusiness className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">
                            {t.home.aboutRoleLabel}
                          </p>
                          <p className="truncate font-medium text-foreground">
                            {roleLabel}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {latestExperience.company}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
