import { Building2, Settings, Wrench, Zap, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectorCard from "./SectorCard";
import { Link } from "wouter";
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/contexts/LanguageContext";

interface SectorsSectionProps {
  showAll?: boolean;
}

export default function SectorsSection({ showAll = false }: SectorsSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.1);
  const { t, isRTL } = useLanguage();

  const sectors = [
    {
      icon: Building2,
      title: t("sectors.contracting"),
      description: t("sectors.contractingDesc"),
    },
    {
      icon: Settings,
      title: t("sectors.facilities"),
      description: t("sectors.facilitiesDesc"),
    },
    {
      icon: Wrench,
      title: t("sectors.maintenance"),
      description: t("sectors.maintenanceDesc"),
    },
    {
      icon: Zap,
      title: t("sectors.specialized"),
      description: t("sectors.specializedDesc"),
    },
    {
      icon: Shield,
      title: t("sectors.security"),
      description: t("sectors.securityDesc"),
    },
  ];

  const displaySectors = showAll ? sectors : sectors.slice(0, 3);

  return (
    <section ref={parallaxRef as any} className="py-12 md:py-20 lg:py-32 bg-background relative overflow-hidden content-auto" data-testid="section-sectors">
      <div 
        className="absolute top-1/4 -right-32 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px]"
        style={{ transform: `translateY(${offset * 0.3}px)` }}
      />
      <div 
        className="absolute bottom-1/4 -left-32 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[80px]"
        style={{ transform: `translateY(${offset * -0.2}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 md:mb-20 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4 animate-slide-up">
            {t("sectors.whatWeDo")}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-5">
            {t("sectors.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("sectors.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {displaySectors.map((sector, index) => (
            <SectorCard
              key={sector.title}
              {...sector}
              index={index}
              onClick={() => console.log(`Clicked: ${sector.title}`)}
            />
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-14">
            <Link href="/sectors">
              <Button 
                size="lg" 
                variant="outline" 
                className="group glass border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-500"
                data-testid="button-view-all-sectors"
              >
                {t("common.viewMore")}
                <ArrowRight className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
