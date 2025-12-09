import { Button } from "@/components/ui/button";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/riyadh_skyline_hero_image.png";

interface HeroSectionProps {
  onExploreServices?: () => void;
  onViewProjects?: () => void;
  onContact?: () => void;
}

export default function HeroSection({ onExploreServices, onViewProjects, onContact }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" data-testid="section-hero">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(210,50%,15%)]/95 via-[hsl(210,50%,20%)]/80 to-[hsl(210,50%,25%)]/60" />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 border border-white/10 rotate-45 animate-float" />
        <div className="absolute bottom-1/3 right-1/3 w-32 h-32 border border-accent/20 rotate-45 animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 right-[15%] w-16 h-16 bg-accent/20 rotate-45 animate-pulse-glow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-white/90 text-sm font-medium">30+ Years of Excellence</span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6" data-testid="text-hero-headline">
            Your Partner in Power, Excellence, and{" "}
            <span className="text-accent">Integrated Contracting Solutions</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl leading-relaxed" data-testid="text-hero-subheadline">
            A Saudi company with more than 30 years of leadership in maintenance, operation, contracting, and specialized technical services.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={onExploreServices}
              className="bg-accent text-accent-foreground font-semibold px-8"
              data-testid="button-explore-services"
            >
              Explore Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onViewProjects}
              className="border-white/30 text-white bg-white/10 backdrop-blur-sm"
              data-testid="button-view-projects"
            >
              Our Projects
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={onContact}
              className="text-white"
              data-testid="button-contact"
            >
              <Play className="mr-2 h-5 w-5" />
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white/60" />
      </div>
    </section>
  );
}
