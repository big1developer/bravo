import { Building2, Settings, Wrench, Zap, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectorCard from "./SectorCard";
import { Link } from "wouter";
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";

const sectors = [
  {
    icon: Building2,
    title: "Contracting Sector",
    description: "General contracting, construction, finishing, restoration, infrastructure, and roads.",
  },
  {
    icon: Settings,
    title: "Facilities Management",
    description: "Global-standard operational models and FM strategies for optimal building performance.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Operation",
    description: "Electrical, mechanical, civil, agriculture, landscaping, and pest control services.",
  },
  {
    icon: Zap,
    title: "Specialized Projects",
    description: "High-technical projects: central A/C, power stations, electricity distribution rooms.",
  },
  {
    icon: Shield,
    title: "Private Security",
    description: "Professional manpower and innovative security methods for complete protection.",
  },
];

interface SectorsSectionProps {
  showAll?: boolean;
}

export default function SectorsSection({ showAll = false }: SectorsSectionProps) {
  const displaySectors = showAll ? sectors : sectors.slice(0, 3);
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.1);

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-background relative overflow-hidden" data-testid="section-sectors">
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
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            Our <span className="text-gradient">Core Sectors</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive contracting and maintenance solutions across multiple industries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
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
                View All Sectors
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
