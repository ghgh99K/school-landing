import { Header } from "@/components/header"
import { HeroCarousel } from "@/components/hero-carousel"
import { AboutSection } from "@/components/about-section"
import { ProgramsSection } from "@/components/programs-section"
import { FacilitiesSection } from "@/components/facilities-section"
import { AdmissionsSection } from "@/components/admissions-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { SocialMediaWidget } from "@/components/social-media-widget"
import { LatestPostsWidget } from "@/components/latest-posts-widget"
import { MapSection } from "@/components/map-section"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <SocialMediaWidget />
      <LatestPostsWidget />
      <main>
        <HeroCarousel />
        <AboutSection />
        <ProgramsSection />
        <FacilitiesSection />
        <AdmissionsSection />
        <MapSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
