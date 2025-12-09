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
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[pulse_20s_ease-in-out_infinite]"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(210,60%,10%)]/90 via-[hsl(210,50%,15%)]/80 to-[hsl(210,40%,20%)]/70" />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[20%] w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-[30%] left-[10%] w-96 h-96 rounded-full bg-blue-500/10 blur-3xl animate-[pulse_4s_ease-in-out_infinite]" />
        
        <div className="absolute top-1/4 right-1/4 w-64 h-64 border border-white/5 rotate-45 animate-float backdrop-blur-sm" />
        <div className="absolute bottom-1/3 right-1/3 w-32 h-32 border border-white/10 rotate-45 animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 right-[15%] w-20 h-20 bg-white/5 backdrop-blur-md rotate-45 animate-[float_8s_ease-in-out_infinite]" />
        <div className="absolute top-[60%] left-[20%] w-24 h-24 border border-white/10 rotate-12 animate-[float_7s_ease-in-out_infinite]" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/20 mb-8 animate-in">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-white/90 text-sm font-medium">30+ Years of Excellence</span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-in-delay-1" data-testid="text-hero-headline">
            Your Partner in Power, Excellence, and{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Integrated Contracting Solutions
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl leading-relaxed animate-in-delay-2" data-testid="text-hero-subheadline">
            A Saudi company with more than 30 years of leadership in maintenance, operation, contracting, and specialized technical services.
          </p>

          <div className="flex flex-wrap gap-4 animate-in-delay-3">
            <Button
              size="lg"
              onClick={onExploreServices}
              className="bg-white text-primary font-semibold px-8 hover:bg-white/90 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-white/20"
              data-testid="button-explore-services"
            >
              Explore Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onViewProjects}
              className="glass border-white/20 text-white hover:bg-white/20 transition-all duration-300"
              data-testid="button-view-projects"
            >
              Our Projects
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={onContact}
              className="text-white/80 hover:text-white hover:bg-white/10 transition-all duration-300"
              data-testid="button-contact"
            >
              <Play className="mr-2 h-5 w-5" />
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-8 h-14 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
