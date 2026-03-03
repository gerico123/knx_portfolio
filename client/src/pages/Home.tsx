import { SmartHomeInterface } from "@/components/smart-home/SmartHomeInterface";
import { ProfileSection } from "@/components/portfolio/ProfileSection";
import { ExpertiseSection } from "@/components/portfolio/ExpertiseSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { TimelineSection } from "@/components/portfolio/TimelineSection";
import { TechStackSection, ContactSection } from "@/components/portfolio/FooterSections";

export default function Home() {
  return (
    <main className="min-h-screen bg-black w-full overflow-x-hidden">
      <SmartHomeInterface />
      <ProfileSection />
      <ExpertiseSection />
      <ProjectsSection />
      <TimelineSection />
      <TechStackSection />
      <ContactSection />
    </main>
  );
}
