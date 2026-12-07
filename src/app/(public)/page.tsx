import { HeroSection } from "@/components/home/hero-section"
import { TechStack } from "@/components/home/tech-stack"
import { AboutSection } from "@/components/home/about-section"
import { ShowcaseSection } from "@/components/home/showcase-section"
import { CtaSection } from "@/components/home/cta-section" // <--- Import

export default function Home() {
  return (
    <div className="flex flex-col pb-0">
      <HeroSection />
      <TechStack />
      <AboutSection />
      <ShowcaseSection />
      <CtaSection /> {/* <--- Pasang di sini */}
    </div>
  )
}