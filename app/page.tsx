import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { WorkSection } from "@/components/work-section"
import { MethodSection } from "@/components/method-section"
import { TrustSection } from "@/components/trust-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0B1F24]">
      <Header />
      <ScrollReveal>
        <HeroSection />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <ServicesSection />
      </ScrollReveal>
      <ScrollReveal delay={0.2}>
        <WorkSection />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <MethodSection />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <TrustSection />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <CTASection />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <Footer />
      </ScrollReveal>
    </main>
  )
}
