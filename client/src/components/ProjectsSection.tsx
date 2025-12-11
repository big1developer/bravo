import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { Link } from "wouter";
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/contexts/LanguageContext";

import kingAbdulazizAirBase from "@assets/King-Abdulaziz-Air-Base-1666694818810_1765432670625.webp";
import kingFaisalAirBase from "@assets/A_U.S._Marine_Corps_KC-130J_Hercules_aircraft_assigned_to_the__1765432670624.jpg";
import ministryOfJustice from "@assets/Justice-Ministry-Launches-Unified-Translation-Services-via-e-L_1765432670625.jpg";
import ministryOfInterior from "@assets/Ministry_of_Interior_Buildings_Cleaning_1765432912854.jpg";
import alNassrClub from "@assets/Al-Nassr_Sports_Club_–_Riyadh_Region_1765432670625.webp";
import ministryOfIndustry from "@assets/Ministry_of_Industry_and_Mineral_Resources_–_Riyadh_City_1765432670625.jpg";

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
      title: language === "ar" ? "قاعدة الملك عبدالعزيز الجوية - القطاع الشرقي" : "King Abdulaziz Air Base - Eastern Sector",
      client: language === "ar" ? "وزارة الدفاع - القوات الجوية الملكية السعودية" : "Ministry of Defense - Royal Saudi Air Force",
      category: language === "ar" ? "تشغيل وصيانة ونظافة" : "Operation, Maintenance & Cleaning",
      location: language === "ar" ? "المنطقة الشرقية" : "Eastern Region",
      image: kingAbdulazizAirBase,
      type: "government",
      value: "384,530,750",
      workers: 870,
    },
    {
      id: 2,
      title: language === "ar" ? "قاعدة الملك فيصل الجوية - القطاع الشمالي" : "King Faisal Air Base - Northern Sector",
      client: language === "ar" ? "وزارة الدفاع - القوات الجوية الملكية السعودية" : "Ministry of Defense - Royal Saudi Air Force",
      category: language === "ar" ? "صيانة ونظافة" : "Maintenance & Cleaning",
      location: language === "ar" ? "منطقة تبوك" : "Tabuk Region",
      image: kingFaisalAirBase,
      type: "government",
      value: "124,998,761",
      workers: 500,
    },
    {
      id: 3,
      title: language === "ar" ? "فرع وزارة العدل بمنطقة مكة المكرمة" : "Ministry of Justice Branch - Makkah Region",
      client: language === "ar" ? "وزارة العدل" : "Ministry of Justice",
      category: language === "ar" ? "صيانة ونظافة" : "Maintenance & Cleaning",
      location: language === "ar" ? "منطقة مكة المكرمة" : "Makkah Region",
      image: ministryOfJustice,
      type: "government",
      value: "42,238,161",
      workers: 300,
    },
    {
      id: 4,
      title: language === "ar" ? "نظافة مباني وزارة الداخلية ومرافقها" : "Ministry of Interior Buildings Cleaning",
      client: language === "ar" ? "وزارة الداخلية" : "Ministry of Interior",
      category: language === "ar" ? "نظافة وإزالة مخلفات" : "Cleaning & Waste Removal",
      location: language === "ar" ? "مدينة الرياض" : "Riyadh City",
      image: ministryOfInterior,
      type: "government",
      value: "23,994,928",
      workers: 70,
    },
    {
      id: 5,
      title: language === "ar" ? "نادي النصر الرياضي" : "Al-Nassr Sports Club",
      client: language === "ar" ? "وزارة الرياضة" : "Ministry of Sports",
      category: language === "ar" ? "تشغيل وصيانة ونظافة" : "Operation, Maintenance & Cleaning",
      location: language === "ar" ? "منطقة الرياض" : "Riyadh Region",
      image: alNassrClub,
      type: "private",
      value: "18,025,352",
      workers: 300,
    },
    {
      id: 6,
      title: language === "ar" ? "وزارة الصناعة والثروة المعدنية" : "Ministry of Industry and Mineral Resources",
      client: language === "ar" ? "وزارة الصناعة والثروة المعدنية" : "Ministry of Industry and Mineral Resources",
      category: language === "ar" ? "تشغيل وصيانة ونظافة" : "Operation, Maintenance & Cleaning",
      location: language === "ar" ? "مدينة الرياض" : "Riyadh City",
      image: ministryOfIndustry,
      type: "government",
      value: "18,371,763",
      workers: 100,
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
