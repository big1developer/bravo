import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";

interface ProjectCardProps {
  title: string;
  client: string;
  category: string;
  location: string;
  image: string;
  onClick?: () => void;
}

export default function ProjectCard({ title, client, category, location, image, onClick }: ProjectCardProps) {
  return (
    <Card
      className="group overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 bg-card/50 backdrop-blur-sm border-border/50"
      onClick={onClick}
      data-testid={`card-project-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-all duration-500" />
        <Badge className="absolute top-4 left-4 bg-white/10 backdrop-blur-md border-white/20 text-white">
          {category}
        </Badge>
        <div className="absolute bottom-4 left-4 right-4 text-white transform transition-all duration-500 translate-y-2 group-hover:translate-y-0">
          <h3 className="text-lg font-semibold mb-1 line-clamp-2">{title}</h3>
          <p className="text-sm text-white/70">{client}</p>
        </div>
      </div>
      <div className="p-4 flex items-center justify-between gap-2 text-sm text-muted-foreground bg-gradient-to-r from-transparent via-primary/5 to-transparent">
        <span className="flex items-center gap-1.5">
          <MapPin className="h-4 w-4" />
          {location}
        </span>
      </div>
    </Card>
  );
}
