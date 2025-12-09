import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { Link } from "wouter";
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/contexts/LanguageContext";

import constructionImage from "@assets/generated_images/construction_equipment_action_shot.png";
import electricalImage from "@assets/generated_images/electrical_panel_installation.png";
import landscapingImage from "@assets/generated_images/landscaping_project_showcase.png";
import sportsImage from "@assets/generated_images/sports_facility_maintenance.png";
import hvacImage from "@assets/generated_images/hvac_installation_project.png";

interface ProjectsSectionProps {
  showFilters?: boolean;
  limit?: number;
}

export default function ProjectsSection({ showFilters = false, limit }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const { language, isRTL } = useLanguage();

  const projects = [
    {
      id: 1,
      title: language === "ar" ? "مدينة الملك فهد العسكرية" : "King Fahd Military City",
      client: language === "ar" ? "وزارة الدفاع" : "Ministry of Defense",
      category: language === "ar" ? "صيانة" : "Maintenance",
      location: language === "ar" ? "الرياض" : "Riyadh",
      image: constructionImage,
      type: "government",
    },
    {
      id: 2,
      title: language === "ar" ? "جامعة الأميرة نورة" : "Princess Noura University",
      client: language === "ar" ? "وزارة التعليم العالي" : "Ministry of Higher Education",
      category: language === "ar" ? "التشغيل والصيانة" : "Operation & Maintenance",
      location: language === "ar" ? "الرياض" : "Riyadh",
      image: electricalImage,
      type: "government",
    },
    {
      id: 3,
      title: language === "ar" ? "قاعدة الملك عبدالعزيز الجوية" : "King Abdulaziz Air Base",
      client: language === "ar" ? "القوات الجوية الملكية السعودية" : "Royal Saudi Air Force",
      category: language === "ar" ? "البنية التحتية" : "Infrastructure",
      location: language === "ar" ? "الظهران" : "Dhahran",
      image: landscapingImage,
      type: "government",
    },
    {
      id: 4,
      title: language === "ar" ? "نادي النصر لكرة القدم" : "Al-Nassr Football Club",
      client: language === "ar" ? "نادي النصر" : "Al-Nassr FC",
      category: language === "ar" ? "النظافة والصيانة" : "Cleaning & Maintenance",
      location: language === "ar" ? "الرياض" : "Riyadh",
      image: sportsImage,
      type: "private",
    },
    {
      id: 5,
      title: language === "ar" ? "ملعب الهلال" : "Al-Hilal Stadium",
      client: language === "ar" ? "نادي الهلال" : "Al-Hilal FC",
      category: language === "ar" ? "إدارة المرافق" : "Facilities Management",
      location: language === "ar" ? "الرياض" : "Riyadh",
      image: hvacImage,
      type: "private",
    },
    {
      id: 6,
      title: language === "ar" ? "ميناء الرقي الجمركي" : "Al-Ruqi Customs Port",
      client: language === "ar" ? "وزارة المالية" : "Ministry of Finance",
      category: language === "ar" ? "خدمات التشغيل والصيانة" : "O&M Services",
      location: language === "ar" ? "الرقي" : "Al-Ruqi",
      image: constructionImage,
      type: "government",
    },
  ];
  
  const filteredProjects = projects.filter(
    (p) => activeFilter === "all" || p.type === activeFilter
  );
  
  const displayProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  const filters = [
    { key: "all", label: language === "ar" ? "جميع المشاريع" : "All Projects" },
    { key: "government", label: language === "ar" ? "حكومي" : "Government" },
    { key: "private", label: language === "ar" ? "خاص" : "Private" },
  ];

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
            {language === "ar" ? "أعمالنا" : "Our Portfolio"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            {language === "ar" ? "المشاريع " : "Featured "}<span className="text-gradient">{language === "ar" ? "المميزة" : "Projects"}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "ar" ? "التميز في خدمة القطاعين الحكومي والخاص" : "Excellence delivered across government and private sectors"}
          </p>
        </div>

        {showFilters && (
          <div className={`flex flex-wrap justify-center gap-3 mb-12 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {filters.map((filter) => (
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
                {language === "ar" ? "عرض جميع المشاريع" : "View All Projects"}
                <ArrowRight className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
