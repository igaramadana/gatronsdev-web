import { Navbar } from "@/components/Layouts/_Navbar"
import { HeroSection } from "@/components/Layouts/Section/_Hero"
import { OurServicesSection } from "@/components/Layouts/Section/_OurService"
import { FooterSection } from "@/components/Layouts/Section/_Footer"

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <OurServicesSection />
      <FooterSection />
    </main>
  )
}