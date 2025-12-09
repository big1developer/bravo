import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import constructionImage from "@assets/generated_images/construction_equipment_action_shot.png";
import electricalImage from "@assets/generated_images/electrical_panel_installation.png";
import landscapingImage from "@assets/generated_images/landscaping_project_showcase.png";
import sportsImage from "@assets/generated_images/sports_facility_maintenance.png";
import hvacImage from "@assets/generated_images/hvac_installation_project.png";
import heroImage from "@assets/generated_images/riyadh_skyline_hero_image.png";

// todo: remove mock functionality
const galleryImages = [
  { id: 1, src: constructionImage, category: "equipment", title: "Heavy Equipment Operations" },
  { id: 2, src: electricalImage, category: "electrical", title: "Electrical Panel Installation" },
  { id: 3, src: landscapingImage, category: "landscaping", title: "Landscaping Projects" },
  { id: 4, src: sportsImage, category: "sports", title: "Sports Facility Works" },
  { id: 5, src: hvacImage, category: "hvac", title: "HVAC Installation" },
  { id: 6, src: heroImage, category: "infrastructure", title: "Infrastructure Development" },
];

interface GallerySectionProps {
  showFilters?: boolean;
}

export default function GallerySection({ showFilters = true }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = [
    { key: "all", label: "All" },
    { key: "equipment", label: "Equipment" },
    { key: "electrical", label: "Electrical" },
    { key: "landscaping", label: "Landscaping" },
    { key: "sports", label: "Sports" },
    { key: "hvac", label: "HVAC" },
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
    <section className="py-16 md:py-24 bg-background relative overflow-hidden" data-testid="section-gallery">
      <div className="absolute top-1/4 -right-32 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 -left-32 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Project Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visual showcase of our expertise across various sectors
          </p>
        </div>

        {showFilters && (
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <Button
                key={cat.key}
                variant={activeFilter === cat.key ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(cat.key)}
                className={`transition-all duration-300 ${activeFilter !== cat.key ? "bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card" : ""}`}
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
              className={`group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(image.id)}
              data-testid={`gallery-image-${image.id}`}
            >
              <div className={`aspect-square ${index === 0 ? "md:aspect-auto md:h-full" : ""}`}>
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-4 md:p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-white font-semibold text-lg">{image.title}</span>
                </div>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 transition-all duration-500 rounded-xl" />
            </div>
          ))}
        </div>
      </div>

      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 bg-black/95 backdrop-blur-xl border-white/10">
          <DialogTitle className="sr-only">Gallery Image View</DialogTitle>
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300"
            data-testid="button-close-lightbox"
          >
            <X className="h-5 w-5" />
          </button>
          
          {selectedImage !== null && (
            <>
              <button
                onClick={() => navigateImage("prev")}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300"
                data-testid="button-prev-image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={() => navigateImage("next")}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300"
                data-testid="button-next-image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              
              <img
                src={filteredImages.find(img => img.id === selectedImage)?.src}
                alt={filteredImages.find(img => img.id === selectedImage)?.title}
                className="w-full h-auto max-h-[85vh] object-contain"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
