import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { WorkSection } from "@/components/work-section"
import { MethodSection } from "@/components/method-section"
import { TrustSection } from "@/components/trust-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0B1F24]">
      <Header />
      <HeroSection />
      <ServicesSection />
      <WorkSection />
      <MethodSection />
      <TrustSection />
      <CTASection />
      <Footer />
    </main>
  )
}
