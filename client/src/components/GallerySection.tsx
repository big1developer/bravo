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
    <section className="py-16 md:py-24 bg-background" data-testid="section-gallery">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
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
              className={`group relative overflow-hidden rounded-lg cursor-pointer ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              onClick={() => setSelectedImage(image.id)}
              data-testid={`gallery-image-${image.id}`}
            >
              <div className={`aspect-square ${index === 0 ? "md:aspect-auto md:h-full" : ""}`}>
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white font-medium">{image.title}</span>
              </div>
              <div className="absolute inset-0 border-4 border-transparent group-hover:border-accent/50 transition-colors rounded-lg" />
            </div>
          ))}
        </div>
      </div>

      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-black/95 border-none">
          <DialogTitle className="sr-only">Gallery Image View</DialogTitle>
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 text-white/80 hover:text-white"
            data-testid="button-close-lightbox"
          >
            <X className="h-6 w-6" />
          </button>
          
          {selectedImage !== null && (
            <>
              <button
                onClick={() => navigateImage("prev")}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white/80 hover:text-white"
                data-testid="button-prev-image"
              >
                <ChevronLeft className="h-10 w-10" />
              </button>
              <button
                onClick={() => navigateImage("next")}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white/80 hover:text-white"
                data-testid="button-next-image"
              >
                <ChevronRight className="h-10 w-10" />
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
