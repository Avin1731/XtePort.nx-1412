import { FileDown, Mail } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/animation/fade-in"
import { PUBLIC_EMAIL } from "@/lib/socials"
import { getDictionary } from "@/lib/i18n"
import { getServerLocale } from "@/lib/i18n-server"

export async function CtaSection() {
  const locale = await getServerLocale();
  const t = getDictionary(locale);

  return (
    <section className="container mx-auto px-4 py-24">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground shadow-2xl sm:px-16 md:py-24">
          
          {/* Background Pattern (Optional) */}
          <div className="absolute top-0 left-0 -z-10 h-full w-full opacity-10">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="0" cy="0" r="40" fill="currentColor" />
              <circle cx="100" cy="100" r="40" fill="currentColor" />
            </svg>
          </div>

          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {t.home.ctaTitle}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
            {t.home.ctaSubtitle}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" variant="secondary" className="group h-14 min-w-[160px] text-base font-semibold">
              <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <FileDown className="mr-2 h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5" />
                Download CV
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline" className="h-14 min-w-[160px] border-primary-foreground/25 bg-transparent text-base text-primary-foreground transition-colors duration-200 hover:bg-primary-foreground/10">
              <Link href={`mailto:${PUBLIC_EMAIL}`}>
                <Mail className="mr-2 h-5 w-5" />
                {t.home.ctaEmailButton}
              </Link>
            </Button>
          </div>

        </div>
      </FadeIn>
    </section>
  )
}