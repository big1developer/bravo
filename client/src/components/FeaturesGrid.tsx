import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { Clock, Shield, Users, Zap, HeartHandshake, TrendingUp, Award, Target } from "lucide-react";
import { useState } from "react";

const features = [
  { icon: Clock, title: "24/7 Support", description: "Round-the-clock emergency response and support services", stat: "24/7" },
  { icon: Shield, title: "Safety First", description: "Zero-incident commitment with comprehensive safety protocols", stat: "0" },
  { icon: Users, title: "Expert Team", description: "Highly skilled professionals with decades of experience", stat: "3K+" },
  { icon: Zap, title: "Fast Response", description: "Quick mobilization for urgent maintenance needs", stat: "<2h" },
  { icon: HeartHandshake, title: "Client Focused", description: "Tailored solutions meeting specific client requirements", stat: "100%" },
  { icon: TrendingUp, title: "Proven Growth", description: "Consistent year-over-year expansion and improvement", stat: "15%" },
  { icon: Award, title: "Award Winning", description: "Recognized excellence in the contracting industry", stat: "50+" },
  { icon: Target, title: "Vision 2030", description: "Aligned with Saudi Arabia's national transformation", stat: "2030" },
];

export default function FeaturesGrid() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.1);
  const mouse = useMousePosition();
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-muted/20 relative overflow-hidden" data-testid="section-features-grid">
      <div 
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
      />
      <div 
        className="absolute bottom-1/4 -right-48 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]"
        style={{ transform: `translate(${mouse.x * 25}px, ${mouse.y * 25}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            Why Bravo
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            Our <span className="text-gradient">Competitive Edge</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative rounded-2xl p-6 cursor-pointer transition-all duration-700 stagger-${(index % 5) + 1}`}
              onMouseEnter={() => setHoveredFeature(index)}
              onMouseLeave={() => setHoveredFeature(null)}
              style={{
                transform: hoveredFeature === index ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
            >
              <div className="absolute inset-0 rounded-2xl glass-card opacity-50 group-hover:opacity-100 transition-all duration-500" />
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-2xl font-bold text-gradient tabular-nums">{feature.stat}</span>
                </div>
                <h3 className="font-semibold mb-2 transition-colors group-hover:text-primary">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
