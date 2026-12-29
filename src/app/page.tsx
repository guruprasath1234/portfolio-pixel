import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JourneySection } from "@/components/JourneySection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TrophiesSection } from "@/components/TrophiesSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <main>
        <ProjectsSection />
        <SkillsSection />
        <JourneySection />
        <TrophiesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
