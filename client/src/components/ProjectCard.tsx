import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, ArrowUpRight, Building2 } from "lucide-react";
import { useState, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";

interface ProjectCardProps {
  id: string;
  title: string;
  client: string;
  category: string;
  location: string;
  image: string;
  index?: number;
}

export default function ProjectCard({ id, title, client, category, location, image, index = 0 }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const { isRTL } = useLanguage();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 10,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
    });
  };

  return (
    <Link href={`/projects/${id}`}>
      <Card
        ref={cardRef}
        className={`group overflow-hidden cursor-pointer transition-all duration-700 bg-card/30 backdrop-blur-xl border-border/30 hover:border-primary/30 stagger-${(index % 5) + 1}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => { setIsHovered(false); setMousePosition({ x: 0, y: 0 }); }}
        onMouseMove={handleMouseMove}
        style={{
          transform: `perspective(1000px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg)`,
        }}
        data-testid={`card-project-${id}`}
      >
      <div className="relative aspect-[4/3] overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-all duration-1000"
            style={{
              transform: isHovered ? `scale(1.15) translate(${mousePosition.x * -2}px, ${mousePosition.y * -2}px)` : 'scale(1)',
            }}
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <Building2 className="w-12 h-12 text-muted-foreground" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-all duration-500" />
        
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at ${50 + mousePosition.x * 3}% ${50 + mousePosition.y * 3}%, rgba(255,255,255,0.1), transparent 50%)`,
          }}
        />
        
        <Badge className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'} bg-white/10 backdrop-blur-xl border-white/20 text-white transition-all duration-500 group-hover:bg-primary group-hover:border-primary`}>
          {category}
        </Badge>
        
        <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0`}>
          <ArrowUpRight className={`h-5 w-5 text-white ${isRTL ? 'rotate-90' : ''}`} />
        </div>
        
        <div className={`absolute bottom-4 ${isRTL ? 'right-4' : 'left-4'} ${isRTL ? 'left-4' : 'right-4'} text-white transform transition-all duration-500 ${isRTL ? 'text-right' : ''}`}>
          <h3 className="text-lg font-semibold mb-1 line-clamp-2 group-hover:text-white transition-colors">{title}</h3>
          <p className="text-sm text-white/70 group-hover:text-white/90 transition-colors">{client}</p>
        </div>
      </div>
      
      <div className={`p-4 flex items-center justify-between gap-2 text-sm text-muted-foreground bg-gradient-to-r from-transparent via-primary/5 to-transparent border-t border-border/30 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <span className={`flex items-center gap-1.5 transition-colors group-hover:text-primary ${isRTL ? 'flex-row-reverse' : ''}`}>
          <MapPin className="h-4 w-4" />
          {location}
        </span>
      </div>
      </Card>
    </Link>
  );
}
