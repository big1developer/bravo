import { useState } from "react";
import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    quote: "Bravo has consistently delivered exceptional quality in all our maintenance projects. Their professionalism and attention to detail are unmatched.",
    author: "Ministry of Interior",
    role: "Government Sector",
    rating: 5,
  },
  {
    id: 2,
    quote: "Working with Bravo on our stadium facilities has been a seamless experience. They understand the unique demands of sports venues.",
    author: "Al-Nassr Football Club",
    role: "Sports Sector",
    rating: 5,
  },
  {
    id: 3,
    quote: "Their comprehensive approach to facilities management has significantly improved our operational efficiency across multiple campuses.",
    author: "Princess Noura University",
    role: "Education Sector",
    rating: 5,
  },
  {
    id: 4,
    quote: "Bravo's security services have provided us with peace of mind. Their team is highly trained and responsive.",
    author: "King Fahd Military City",
    role: "Defense Sector",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const mouse = useMousePosition();
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-muted/20 relative overflow-hidden" data-testid="section-testimonials">
      <div 
        className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"
        style={{ transform: `translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
      />
      <div 
        className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]"
        style={{ transform: `translate(${mouse.x * -15}px, ${mouse.y * -15}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            Client Feedback
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="glass-card p-8 md:p-12 rounded-3xl relative group">
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative">
              <Quote className="h-12 w-12 text-primary/30 mb-6" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl text-foreground leading-relaxed mb-8 font-medium">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-lg">{testimonials[currentIndex].author}</div>
                  <div className="text-muted-foreground">{testimonials[currentIndex].role}</div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevTestimonial}
                    className="glass border-border/30 hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                    data-testid="button-prev-testimonial"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextTestimonial}
                    className="glass border-border/30 hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                    data-testid="button-next-testimonial"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'w-8 bg-primary' : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                data-testid={`dot-testimonial-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
