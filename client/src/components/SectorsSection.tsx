import { Building2, Settings, Wrench, Zap, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectorCard from "./SectorCard";
import { Link } from "wouter";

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

  return (
    <section className="py-16 md:py-24 bg-background" data-testid="section-sectors">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Core Sectors
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive contracting and maintenance solutions across multiple industries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {displaySectors.map((sector) => (
            <SectorCard
              key={sector.title}
              {...sector}
              onClick={() => console.log(`Clicked: ${sector.title}`)}
            />
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-12">
            <Link href="/sectors">
              <Button size="lg" variant="outline" data-testid="button-view-all-sectors">
                View All Sectors
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
