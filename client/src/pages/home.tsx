import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import SectorsSection from "@/components/SectorsSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import UniqueSection from "@/components/UniqueSection";
import ClientsSection from "@/components/ClientsSection";
import CTASection from "@/components/CTASection";
import TimelineSection from "@/components/TimelineSection";
import ServicesShowcase from "@/components/ServicesShowcase";
import TestimonialsSection from "@/components/TestimonialsSection";
import CertificationsSection from "@/components/CertificationsSection";
import PartnersSection from "@/components/PartnersSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import NewsSection from "@/components/NewsSection";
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
      <ServicesShowcase />
      <UniqueSection />
      <TimelineSection />
      <ProjectsSection limit={3} />
      <FeaturesGrid />
      <TestimonialsSection />
      <CertificationsSection />
      <ClientsSection />
      <PartnersSection />
      <NewsSection />
      <CTASection />
    </main>
  );
}
