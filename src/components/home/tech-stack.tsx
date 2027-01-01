import { asc } from "drizzle-orm"
import { FadeIn } from "@/components/animation/fade-in"
import { TechLogo } from "@/components/tech/tech-logo"
import { SectionHeading } from "@/components/ui/section-heading"
import { techStack } from "@/db/schema"
import { db } from "@/lib/db"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

const FALLBACK_TECHNOLOGIES = [
  { id: "nextjs", name: "Next.js 16", category: "Frontend", iconName: "nextdotjs" },
  { id: "typescript", name: "TypeScript", category: "Frontend", iconName: "typescript" },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend", iconName: "tailwindcss" },
  { id: "motion", name: "Motion", category: "Frontend", iconName: "framer" },
  { id: "postgresql", name: "PostgreSQL", category: "Backend & Database", iconName: "postgresql" },
  { id: "drizzle", name: "Drizzle ORM", category: "Backend & Database", iconName: "drizzle" },
]

export async function TechStack() {
  const [rows, locale] = await Promise.all([
    db
      .select({
        id: techStack.id,
        name: techStack.name,
        category: techStack.category,
        iconName: techStack.iconName,
      })
      .from(techStack)
      .orderBy(
        asc(techStack.domainOrder),
        asc(techStack.sortOrder),
        asc(techStack.createdAt)
      )
      .catch(() => []),
    getServerLocale(),
  ])
  const t = getDictionary(locale)
  const items = rows.length > 0 ? rows : FALLBACK_TECHNOLOGIES

  const groupedByDomain = items.reduce<Record<string, typeof items>>(
    (acc, item) => {
      const domain = item.category?.trim() || "Core Stack"
      if (!acc[domain]) acc[domain] = []
      acc[domain].push(item)
      return acc
    },
    {}
  )

  const domainNames = Object.keys(groupedByDomain)

  return (
    <section className="container mx-auto px-4 py-16 md:py-20">
      <SectionHeading
        title={t.home.techTitle}
        subtitle={t.home.techSubtitle}
        centered
        className="mb-10"
      />

      <FadeIn delay={0.06}>
        <div className="mx-auto max-w-5xl divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/90 bg-card shadow-xs">
          {domainNames.map((domain) => (
            <div
              key={domain}
              className="flex flex-col gap-3 p-4 transition-colors hover:bg-muted/20 sm:px-6 sm:py-5 md:flex-row md:items-start md:gap-6"
            >
              <div className="flex shrink-0 items-center justify-between gap-2 md:w-48 md:pt-1.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {domain}
                </h3>
                <span className="text-[11px] tabular-nums text-muted-foreground/70 md:hidden">
                  {groupedByDomain[domain].length}
                </span>
              </div>

              <div className="flex min-w-0 flex-1 flex-wrap gap-2">
                {groupedByDomain[domain].map((tech) => (
                  <div
                    key={tech.id}
                    className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary/40 hover:bg-muted/50"
                  >
                    <TechLogo name={tech.name} iconName={tech.iconName} />
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
