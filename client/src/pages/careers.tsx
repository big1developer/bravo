import CareersSection from "@/components/CareersSection";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Careers() {
  const { language } = useLanguage();
  
  return (
    <main className="pt-20">
      <div className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {language === "ar" ? "الوظائف" : "Careers"}
          </h1>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            {language === "ar" ? "انضم لفريقنا من أكثر من 3000 متخصص يبنون التميز" : "Join our team of 3000+ professionals building excellence"}
          </p>
        </div>
      </div>
      <CareersSection />
    </main>
  );
}
