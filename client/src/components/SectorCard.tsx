import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { type LucideIcon } from "lucide-react";

interface SectorCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color?: string;
  onClick?: () => void;
}

export default function SectorCard({ icon: Icon, title, description, color = "accent", onClick }: SectorCardProps) {
  return (
    <Card
      className="group relative p-6 md:p-8 cursor-pointer transition-all duration-300 hover:-translate-y-1 border-l-4 border-l-transparent hover:border-l-accent overflow-visible"
      onClick={onClick}
      data-testid={`card-sector-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className={`w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-5 transition-colors group-hover:bg-accent/20`}>
        <Icon className="h-7 w-7 text-accent" />
      </div>
      
      <h3 className="text-xl font-semibold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed mb-4">{description}</p>
      
      <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
        Learn More
        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </Card>
  );
}
