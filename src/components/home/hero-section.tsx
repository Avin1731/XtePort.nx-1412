import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { SocialLinks } from "@/components/layout/social-links"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/animation/fade-in"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

export async function HeroSection() {
  const locale = await getServerLocale();
  const t = getDictionary(locale);

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden py-10 text-center md:py-20">
      <div className="container relative z-10 flex flex-col items-center gap-6 px-4">
        
        {/* Badge / Label Kecil */}
        <FadeIn direction="down" delay={0.1}>
          <div className="rounded-full border bg-muted/50 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur">
            🚀 {t.home.heroBadge}
          </div>
        </FadeIn>

        {/* Judul Besar */}
        <FadeIn delay={0.2}>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-7xl">
            {t.home.heroGreeting} <span className="text-primary">Avin</span>
            <br />
            <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              Fullstack Developer.
            </span>
          </h1>
        </FadeIn>

        {/* Deskripsi */}
        <FadeIn delay={0.4}>
          <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
            {t.home.heroSubtitle}
          </p>
        </FadeIn>

        {/* Tombol CTA */}
        <FadeIn delay={0.6} className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 px-8 text-base">
            <Link href="/projects">
              {t.home.heroPrimaryCta} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base">
            <Link href="/about">{t.home.heroSecondaryCta}</Link>
          </Button>
        </FadeIn>

        {/* Social Links */}
        <FadeIn delay={0.8} className="mt-8">
          <SocialLinks className="justify-center" />
        </FadeIn>

      </div>

      {/* Background Gradient (Hiasan) */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 opacity-20 blur-[100px] bg-primary rounded-full pointer-events-none" />
    </section>
  )
}