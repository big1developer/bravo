import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import SectorsSection from "@/components/SectorsSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import UniqueSection from "@/components/UniqueSection";
import ClientsSection from "@/components/ClientsSection";
import CTASection from "@/components/CTASection";
import { useLocation } from "wouter";

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <main>
      <HeroSection
        onExploreServices={() => navigate("/sectors")}
        onViewProjects={() => navigate("/projects")}
        onContact={() => navigate("/contact")}
      />
      <StatsBar />
      <AboutSection showFull={false} />
      <SectorsSection showAll={false} />
      <UniqueSection />
      <ProjectsSection limit={3} />
      <ClientsSection />
      <CTASection />
    </main>
  );
}
