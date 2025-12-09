import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { type LucideIcon } from "lucide-react";

interface SectorCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick?: () => void;
}

export default function SectorCard({ icon: Icon, title, description, onClick }: SectorCardProps) {
  return (
    <Card
      className="group relative p-6 md:p-8 cursor-pointer transition-all duration-500 hover:-translate-y-2 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:shadow-2xl hover:shadow-primary/10 overflow-visible"
      onClick={onClick}
      data-testid={`card-sector-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/10 flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20">
          <Icon className="h-7 w-7 text-primary transition-transform duration-500 group-hover:rotate-6" />
        </div>
        
        <h3 className="text-xl font-semibold text-foreground mb-3 transition-colors duration-300">{title}</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">{description}</p>
        
        <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-2">
          Learn More
          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Card>
  );
}
