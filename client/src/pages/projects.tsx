import ProjectsSection from "@/components/ProjectsSection";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Projects() {
  const { language } = useLanguage();
  
  return (
    <main className="pt-20">
      <div className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {language === "ar" ? "مشاريعنا" : "Our Projects"}
          </h1>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            {language === "ar" ? "التميز في خدمة القطاعين الحكومي والخاص" : "Excellence delivered across government and private sectors"}
          </p>
        </div>
      </div>
      <ProjectsSection showFilters={true} />
    </main>
  );
}
