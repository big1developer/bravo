import GallerySection from "@/components/GallerySection";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Gallery() {
  const { language } = useLanguage();
  
  return (
    <main className="pt-20">
      <div className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {language === "ar" ? "معرض الصور" : "Gallery"}
          </h1>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            {language === "ar" ? "عرض بصري لخبرتنا ومشاريعنا المنجزة" : "Visual showcase of our expertise and completed projects"}
          </p>
        </div>
      </div>
      <GallerySection showFilters={true} />
    </main>
  );
}
