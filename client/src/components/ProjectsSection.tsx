import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { Link } from "wouter";

import constructionImage from "@assets/generated_images/construction_equipment_action_shot.png";
import electricalImage from "@assets/generated_images/electrical_panel_installation.png";
import landscapingImage from "@assets/generated_images/landscaping_project_showcase.png";
import sportsImage from "@assets/generated_images/sports_facility_maintenance.png";
import hvacImage from "@assets/generated_images/hvac_installation_project.png";

// todo: remove mock functionality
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
  
  const filteredProjects = projects.filter(
    (p) => activeFilter === "all" || p.type === activeFilter
  );
  
  const displayProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <section className="py-16 md:py-24 bg-muted/30" data-testid="section-projects">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Excellence delivered across government and private sectors
          </p>
        </div>

        {showFilters && (
          <div className="flex flex-wrap justify-center gap-2 mb-10">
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
                data-testid={`button-filter-${filter.key}`}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {displayProjects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              onClick={() => console.log(`Project clicked: ${project.title}`)}
            />
          ))}
        </div>

        {limit && (
          <div className="text-center mt-12">
            <Link href="/projects">
              <Button size="lg" variant="outline" data-testid="button-view-all-projects">
                View All Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
