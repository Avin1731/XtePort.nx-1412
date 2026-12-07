import { FadeIn } from "@/components/animation/fade-in"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

const technologies = [
  { name: "Next.js 16", category: "Framework" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Framer Motion", category: "Animation" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Drizzle ORM", category: "Backend" },
]

export async function TechStack() {
  const locale = await getServerLocale();
  const t = getDictionary(locale);

  return (
    <section className="container mx-auto px-4 py-20">
      <FadeIn>
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight">{t.home.techTitle}</h2>
          <p className="text-muted-foreground mt-2">
            {t.home.techSubtitle}
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {technologies.map((tech, index) => (
          <FadeIn key={tech.name} delay={index * 0.05}>
            <div className="group relative overflow-hidden rounded-xl border bg-card p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-sm">
              <div className="relative z-10">
                <p className="font-semibold">{tech.name}</p>
                <p className="text-xs text-muted-foreground">{tech.category}</p>
              </div>
              {/* Hover Effect */}
              <div className="absolute inset-0 -z-10 bg-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}