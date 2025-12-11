import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { useMousePosition } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@assets/3_1765259068712.jpg";

interface HeroSectionProps {
  onExploreServices?: () => void;
  onViewProjects?: () => void;
  onContact?: () => void;
}

export default function HeroSection({ onExploreServices, onViewProjects, onContact }: HeroSectionProps) {
  const mouse = useMousePosition();
  const { t, isRTL } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" data-testid="section-hero">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 transition-transform duration-1000"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          transform: `scale(1.1) translate(${mouse.x * -10}px, ${mouse.y * -10}px)`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(210,60%,8%)]/90 via-[hsl(210,50%,12%)]/80 to-[hsl(210,40%,18%)]/70" />
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-[15%] right-[15%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px] animate-morph"
          style={{ transform: `translate(${mouse.x * 30}px, ${mouse.y * 30}px)` }}
        />
        <div 
          className="absolute bottom-[20%] left-[5%] w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[120px] animate-morph"
          style={{ animationDelay: "4s", transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px)` }}
        />
        <div 
          className="absolute top-[50%] right-[30%] w-[300px] h-[300px] rounded-full bg-cyan-500/10 blur-[80px] animate-morph"
          style={{ animationDelay: "2s" }}
        />
        
        <div 
          className="absolute top-[20%] right-[25%] w-72 h-72 border border-white/10 rotate-45 animate-float backdrop-blur-[2px]"
          style={{ transform: `rotate(45deg) translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
        />
        <div 
          className="absolute bottom-[25%] right-[35%] w-40 h-40 border border-white/10 rotate-45 animate-float"
          style={{ animationDelay: "2s", transform: `rotate(45deg) translate(${mouse.x * 15}px, ${mouse.y * 15}px)` }}
        />
        <div 
          className="absolute top-[45%] right-[10%] w-24 h-24 bg-white/5 backdrop-blur-md rotate-45 animate-float-slow"
          style={{ transform: `rotate(45deg) translate(${mouse.x * 25}px, ${mouse.y * 25}px)` }}
        />
        <div 
          className="absolute top-[65%] left-[15%] w-32 h-32 border border-white/10 rotate-12 animate-float-slow"
          style={{ animationDelay: "1s" }}
        />
        <div 
          className="absolute top-[30%] left-[8%] w-16 h-16 bg-primary/20 backdrop-blur-sm rotate-45 animate-float"
          style={{ animationDelay: "3s" }}
        />
        
        <div className="absolute top-[40%] right-[40%] w-2 h-2 rounded-full bg-white/40 animate-pulse" />
        <div className="absolute top-[60%] right-[20%] w-1 h-1 rounded-full bg-white/30 animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-[25%] left-[30%] w-1.5 h-1.5 rounded-full bg-blue-400/50 animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-[35%] left-[25%] w-1 h-1 rounded-full bg-cyan-400/40 animate-pulse" style={{ animationDelay: "0.5s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 py-20 md:py-32">
        <div className={`max-w-3xl ${isRTL ? 'mr-auto text-right' : 'ml-0'}`}>
          <div className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass border-white/20 mb-6 md:mb-8 animate-slide-up group cursor-default rtl-preserve ${isRTL ? 'flex-row-reverse' : ''}`}>
            <span className="relative w-2.5 h-2.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
              <span className="relative block w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-white/90 text-sm font-medium tracking-wide">{t("hero.tagline")}</span>
          </div>

          <h1 
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 md:mb-8"
            style={{ animationDelay: "0.2s" }}
            data-testid="text-hero-headline"
          >
            <span className="animate-slide-up inline-block">{t("hero.title")}</span>
            <br />
            <span 
              className="animate-slide-up inline-block text-gradient bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 animate-gradient"
              style={{ animationDelay: "0.3s" }}
            >
              {t("hero.titleHighlight")}
            </span>
          </h1>

          <p 
            className="text-base md:text-lg lg:text-xl text-white/60 mb-8 md:mb-12 max-w-2xl leading-relaxed animate-slide-up"
            style={{ animationDelay: "0.5s" }}
            data-testid="text-hero-subheadline"
          >
            {t("hero.subtitle")}
          </p>

          <div className={`flex flex-wrap gap-3 md:gap-4 animate-slide-up rtl-preserve ${isRTL ? 'flex-row-reverse justify-end' : ''}`} style={{ animationDelay: "0.6s" }}>
            <Button
              size="lg"
              onClick={onExploreServices}
              className="relative group bg-white text-primary font-semibold px-8 overflow-hidden hover:shadow-2xl hover:shadow-white/20 transition-all duration-500"
              data-testid="button-explore-services"
            >
              <span className="relative z-10 flex items-center">
                {t("hero.exploreServices")}
                <ArrowRight className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-cyan-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onViewProjects}
              className="glass border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-500 group"
              data-testid="button-view-projects"
            >
              {t("projects.title")}
              <span className={`w-6 h-6 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white/10 transition-all ${isRTL ? 'mr-2' : 'ml-2'}`}>
                <ArrowRight className={`h-3 w-3 ${isRTL ? 'rotate-180' : ''}`} />
              </span>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={onContact}
              className="text-white/70 hover:text-white hover:bg-white/10 transition-all duration-500 group"
              data-testid="button-contact"
            >
              <span className={`relative ${isRTL ? 'ml-2' : 'mr-2'}`}>
                <span className="absolute inset-0 rounded-full bg-white/20 scale-150 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500" />
                <Play className="relative h-5 w-5" />
              </span>
              {t("hero.contactUs")}
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-slide-up" style={{ animationDelay: "0.8s" }}>
        <span className="text-white/40 text-xs tracking-widest uppercase">{t("hero.scrollDown")}</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
