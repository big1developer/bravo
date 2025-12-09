import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { Link } from "wouter";
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";

import constructionImage from "@assets/generated_images/construction_equipment_action_shot.png";
import electricalImage from "@assets/generated_images/electrical_panel_installation.png";
import landscapingImage from "@assets/generated_images/landscaping_project_showcase.png";
import sportsImage from "@assets/generated_images/sports_facility_maintenance.png";
import hvacImage from "@assets/generated_images/hvac_installation_project.png";

const projects = [
  {
    id: 1,
    title: "King Fahd Military City",
    client: "Ministry of Defense",
    category: "Maintenance",
    location: "Riyadh",
    image: constructionImage,
    type: "government",
  },
  {
    id: 2,
    title: "Princess Noura University",
    client: "Ministry of Higher Education",
    category: "Operation & Maintenance",
    location: "Riyadh",
    image: electricalImage,
    type: "government",
  },
  {
    id: 3,
    title: "King Abdulaziz Air Base",
    client: "Royal Saudi Air Force",
    category: "Infrastructure",
    location: "Dhahran",
    image: landscapingImage,
    type: "government",
  },
  {
    id: 4,
    title: "Al-Nassr Football Club",
    client: "Al-Nassr FC",
    category: "Cleaning & Maintenance",
    location: "Riyadh",
    image: sportsImage,
    type: "private",
  },
  {
    id: 5,
    title: "Al-Hilal Stadium",
    client: "Al-Hilal FC",
    category: "Facilities Management",
    location: "Riyadh",
    image: hvacImage,
    type: "private",
  },
  {
    id: 6,
    title: "Al-Ruqi Customs Port",
    client: "Ministry of Finance",
    category: "O&M Services",
    location: "Al-Ruqi",
    image: constructionImage,
    type: "government",
  },
];

interface ProjectsSectionProps {
  showFilters?: boolean;
  limit?: number;
}

export default function ProjectsSection({ showFilters = false, limit }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  
  const filteredProjects = projects.filter(
    (p) => activeFilter === "all" || p.type === activeFilter
  );
  
  const displayProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-muted/20 relative overflow-hidden" data-testid="section-projects">
      <div 
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"
      />
      <div 
        className="absolute top-1/3 -left-32 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px]"
        style={{ transform: `translateY(${offset * 0.2}px)` }}
      />
      <div 
        className="absolute bottom-1/3 -right-32 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px]"
        style={{ transform: `translateY(${offset * -0.15}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 md:mb-20 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Excellence delivered across government and private sectors
          </p>
        </div>

        {showFilters && (
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { key: "all", label: "All Projects" },
              { key: "government", label: "Government" },
              { key: "private", label: "Private" },
            ].map((filter) => (
              <Button
                key={filter.key}
                variant={activeFilter === filter.key ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(filter.key)}
                className={`transition-all duration-500 ${
                  activeFilter !== filter.key 
                    ? "bg-card/30 backdrop-blur-xl border-border/30 hover:bg-card/60 hover:border-primary/30" 
                    : "shadow-lg shadow-primary/20"
                }`}
                data-testid={`button-filter-${filter.key}`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {displayProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              {...project}
              index={index}
              onClick={() => console.log(`Project clicked: ${project.title}`)}
            />
          ))}
        </div>

        {limit && (
          <div className="text-center mt-14">
            <Link href="/projects">
              <Button 
                size="lg" 
                variant="outline"
                className="group glass border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-500"
                data-testid="button-view-all-projects"
              >
                View All Projects
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
