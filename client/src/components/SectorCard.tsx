import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { type LucideIcon } from "lucide-react";
import { useState, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface SectorCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick?: () => void;
  index?: number;
}

export default function SectorCard({ icon: Icon, title, description, onClick, index = 0 }: SectorCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const { t, isRTL } = useLanguage();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <Card
      ref={cardRef}
      className={`group relative p-6 md:p-8 cursor-pointer transition-all duration-500 bg-card/30 backdrop-blur-xl border-border/30 overflow-visible hover:bg-card/60 hover:shadow-2xl hover:shadow-primary/10 stagger-${(index % 5) + 1} ${isRTL ? 'text-right' : ''}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg) translateY(${mousePosition.y < 0 ? -4 : 0}px)`,
      }}
      data-testid={`card-sector-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div 
        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x * 2}% ${50 + mousePosition.y * 2}%, hsl(var(--primary) / 0.15), transparent 50%)`,
        }}
      />
      
      <div className="absolute -inset-px rounded-lg bg-gradient-to-br from-primary/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative">
        <div className={`relative w-16 h-16 mb-6 ${isRTL ? 'mr-auto' : ''}`}>
          <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
          <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 backdrop-blur-sm border border-primary/10 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-primary/20">
            <Icon className="h-8 w-8 text-primary transition-all duration-500 group-hover:scale-110" />
          </div>
        </div>
        
        <h3 className="text-xl font-semibold text-foreground mb-3 transition-colors duration-300 group-hover:text-primary">{title}</h3>
        <p className="text-muted-foreground leading-relaxed mb-5">{description}</p>
        
        <div className={`flex items-center text-sm font-medium text-primary translate-x-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {t("sectors.learnMore")}
          <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
        </div>
      </div>
    </Card>
  );
}
