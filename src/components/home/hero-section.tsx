import Link from "next/link"
import { FadeIn } from "@/components/animation/fade-in"
import { SocialLinks } from "@/components/layout/social-links"
import { Button } from "@/components/ui/button"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

export async function HeroSection() {
  const locale = await getServerLocale()
  const t = getDictionary(locale)

  return (
    <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-12 text-center md:py-20">
      <div className="container mx-auto flex flex-col items-center gap-6 px-4">
        <FadeIn delay={0} immediate>
          <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            {t.home.heroGreeting} <span className="text-primary">Avin</span>
            <span className="mt-1 block text-muted-foreground">
              Fullstack Developer.
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.08} immediate>
          <p className="max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            {t.home.heroSubtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.14} immediate className="flex flex-col gap-3 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="h-12 px-8 text-base shadow-sm transition-colors duration-200"
          >
            <Link href="/projects">{t.home.heroPrimaryCta}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 px-8 text-base transition-colors duration-200"
          >
            <Link href="/about">{t.home.heroSecondaryCta}</Link>
          </Button>
        </FadeIn>

        <FadeIn delay={0.2} immediate className="mt-4">
          <SocialLinks className="justify-center" />
        </FadeIn>
      </div>
    </section>
  )
}
