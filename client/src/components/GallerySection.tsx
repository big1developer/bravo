import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/contexts/LanguageContext";

import constructionImage from "@assets/generated_images/construction_equipment_action_shot.png";
import electricalImage from "@assets/generated_images/electrical_panel_installation.png";
import landscapingImage from "@assets/generated_images/landscaping_project_showcase.png";
import sportsImage from "@assets/generated_images/sports_facility_maintenance.png";
import hvacImage from "@assets/generated_images/hvac_installation_project.png";
import heroImage from "@assets/generated_images/riyadh_skyline_hero_image.png";

interface GallerySectionProps {
  showFilters?: boolean;
}

export default function GallerySection({ showFilters = true }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const { language, isRTL } = useLanguage();

  const galleryImages = [
    { id: 1, src: constructionImage, category: "equipment", title: language === "ar" ? "عمليات المعدات الثقيلة" : "Heavy Equipment Operations" },
    { id: 2, src: electricalImage, category: "electrical", title: language === "ar" ? "تركيب اللوحات الكهربائية" : "Electrical Panel Installation" },
    { id: 3, src: landscapingImage, category: "landscaping", title: language === "ar" ? "مشاريع تنسيق الحدائق" : "Landscaping Projects" },
    { id: 4, src: sportsImage, category: "sports", title: language === "ar" ? "أعمال المرافق الرياضية" : "Sports Facility Works" },
    { id: 5, src: hvacImage, category: "hvac", title: language === "ar" ? "تركيب التكييف" : "HVAC Installation" },
    { id: 6, src: heroImage, category: "infrastructure", title: language === "ar" ? "تطوير البنية التحتية" : "Infrastructure Development" },
  ];

  const categories = [
    { key: "all", label: language === "ar" ? "الكل" : "All" },
    { key: "equipment", label: language === "ar" ? "المعدات" : "Equipment" },
    { key: "electrical", label: language === "ar" ? "الكهرباء" : "Electrical" },
    { key: "landscaping", label: language === "ar" ? "تنسيق الحدائق" : "Landscaping" },
    { key: "sports", label: language === "ar" ? "الرياضة" : "Sports" },
    { key: "hvac", label: language === "ar" ? "التكييف" : "HVAC" },
  ];

  const filteredImages = galleryImages.filter(
    (img) => activeFilter === "all" || img.category === activeFilter
  );

  const currentIndex = selectedImage !== null 
    ? filteredImages.findIndex(img => img.id === selectedImage) 
    : -1;

  const navigateImage = (direction: "prev" | "next") => {
    if (currentIndex === -1) return;
    const newIndex = direction === "prev" 
      ? (currentIndex - 1 + filteredImages.length) % filteredImages.length
      : (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[newIndex].id);
  };

  return (
    <section ref={parallaxRef as any} className="py-12 md:py-20 lg:py-32 bg-background relative overflow-hidden" data-testid="section-gallery">
      <div 
        className="absolute top-1/4 -right-48 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"
        style={{ transform: `translateY(${offset * 0.25}px)` }}
      />
      <div 
        className="absolute bottom-1/4 -left-48 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]"
        style={{ transform: `translateY(${offset * -0.2}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            {language === "ar" ? "أعمالنا" : "Our Work"}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-5">
            {language === "ar" ? "معرض " : "Project "}<span className="text-gradient">{language === "ar" ? "المشاريع" : "Gallery"}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "ar" ? "عرض بصري لخبرتنا عبر مختلف القطاعات" : "Visual showcase of our expertise across various sectors"}
          </p>
        </div>

        {showFilters && (
          <div className={`flex flex-wrap justify-center gap-3 mb-12 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {categories.map((cat) => (
              <Button
                key={cat.key}
                variant={activeFilter === cat.key ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(cat.key)}
                className={`transition-all duration-500 ${
                  activeFilter !== cat.key 
                    ? "bg-card/30 backdrop-blur-xl border-border/30 hover:bg-card/60 hover:border-primary/30" 
                    : "shadow-lg shadow-primary/20"
                }`}
                data-testid={`button-gallery-filter-${cat.key}`}
              >
                {cat.label}
              </Button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              } stagger-${(index % 5) + 1}`}
              onClick={() => setSelectedImage(image.id)}
              onMouseEnter={() => setHoveredImage(image.id)}
              onMouseLeave={() => setHoveredImage(null)}
              data-testid={`gallery-image-${image.id}`}
            >
              <div className={`aspect-square ${index === 0 ? "md:aspect-auto md:h-full" : ""}`}>
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-1000"
                  style={{
                    transform: hoveredImage === image.id ? 'scale(1.15)' : 'scale(1)',
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-4 transform scale-75 group-hover:scale-100 transition-transform duration-500">
                  <ZoomIn className="h-6 w-6 text-white" />
                </div>
                <span className="text-white font-semibold text-lg px-4 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {image.title}
                </span>
              </div>
              
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 transition-all duration-500 rounded-2xl pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-6xl p-0 bg-black/95 backdrop-blur-2xl border-white/10 overflow-hidden">
          <DialogTitle className="sr-only">{language === "ar" ? "عرض صورة المعرض" : "Gallery Image View"}</DialogTitle>
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300"
            data-testid="button-close-lightbox"
          >
            <X className="h-5 w-5" />
          </button>
          
          {selectedImage !== null && (
            <>
              <button
                onClick={() => navigateImage("prev")}
                className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 z-50 w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300`}
                data-testid="button-prev-image"
              >
                <ChevronLeft className={`h-7 w-7 ${isRTL ? 'rotate-180' : ''}`} />
              </button>
              <button
                onClick={() => navigateImage("next")}
                className={`absolute ${isRTL ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 z-50 w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300`}
                data-testid="button-next-image"
              >
                <ChevronRight className={`h-7 w-7 ${isRTL ? 'rotate-180' : ''}`} />
              </button>
              
              <img
                src={filteredImages.find(img => img.id === selectedImage)?.src}
                alt={filteredImages.find(img => img.id === selectedImage)?.title}
                className="w-full h-auto max-h-[90vh] object-contain animate-scale-in"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-xl font-semibold text-center">
                  {filteredImages.find(img => img.id === selectedImage)?.title}
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
