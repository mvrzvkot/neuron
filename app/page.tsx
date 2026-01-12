import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { NewsPreviewSection } from "@/components/sections/news-preview-section"
import { MembersSection } from "@/components/sections/members-section"
import { JoinSection } from "@/components/sections/join-section"
import { ContactSection } from "@/components/sections/contact-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <NewsPreviewSection />
      <MembersSection />
      <JoinSection />
      <ContactSection />
    </>
  )
}
