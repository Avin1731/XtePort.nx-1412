import { asc } from "drizzle-orm"
import { FadeIn } from "@/components/animation/fade-in"
import { techStack } from "@/db/schema"
import { db } from "@/lib/db"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

const FALLBACK_TECHNOLOGIES = [
  { id: "nextjs", name: "Next.js 16", category: "Framework" },
  { id: "typescript", name: "TypeScript", category: "Language" },
  { id: "tailwind", name: "Tailwind CSS", category: "Styling" },
  { id: "motion", name: "Motion", category: "Animation" },
  { id: "postgresql", name: "PostgreSQL", category: "Database" },
  { id: "drizzle", name: "Drizzle ORM", category: "Backend" },
]

export async function TechStack() {
  const [rows, locale] = await Promise.all([
    db
      .select({
        id: techStack.id,
        name: techStack.name,
        category: techStack.category,
      })
      .from(techStack)
      .orderBy(asc(techStack.createdAt))
      .catch(() => []),
    getServerLocale(),
  ])
  const t = getDictionary(locale)
  const items = rows.length > 0 ? rows : FALLBACK_TECHNOLOGIES

  return (
    <section className="container mx-auto px-4 py-16 md:py-20">
      <FadeIn>
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight">{t.home.techTitle}</h2>
          <p className="mt-2 text-muted-foreground">{t.home.techSubtitle}</p>
        </div>
      </FadeIn>

      <FadeIn delay={0.06}>
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-2.5">
          {items.map((tech) => (
            <div
              key={tech.id}
              className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card px-4 py-2.5 text-sm shadow-xs transition-colors duration-200 hover:border-primary/40 hover:bg-muted/50"
            >
              <span className="font-medium text-foreground">{tech.name}</span>
              {tech.category && (
                <span className="text-xs text-muted-foreground">
                  {tech.category}
                </span>
              )}
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
