import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";
import { Building2, Award, Users, Rocket, Target, Star } from "lucide-react";

const milestones = [
  { year: "1991", icon: Building2, title: "Foundation", description: "Bravo Trading & Contracting established in Riyadh" },
  { year: "2000", icon: Award, title: "ISO Certification", description: "Achieved first ISO quality management certification" },
  { year: "2010", icon: Users, title: "1000+ Employees", description: "Workforce expansion milestone reached" },
  { year: "2018", icon: Rocket, title: "Major Contracts", description: "Awarded key government ministry contracts" },
  { year: "2023", icon: Target, title: "Vision 2030", description: "Strategic alignment with Saudi Vision 2030" },
  { year: "2024", icon: Star, title: "3000+ Team", description: "Over 3000 skilled professionals" },
];

export default function TimelineSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-muted/20 relative overflow-hidden" data-testid="section-timeline">
      <div 
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent"
        style={{ transform: `translateX(${offset * 0.1}px)` }}
      />
      <div className="absolute bottom-1/4 -left-32 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            Our Journey
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            30+ Years of <span className="text-gradient">Growth</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From humble beginnings to becoming a leader in the industry
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden md:block" />
          
          <div className="space-y-8 md:space-y-0">
            {milestones.map((milestone, index) => (
              <div 
                key={milestone.year}
                className={`relative md:flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} stagger-${(index % 5) + 1}`}
              >
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className={`glass-card p-6 rounded-2xl group hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 ${index % 2 === 0 ? 'md:ml-auto' : ''} max-w-md`}>
                    <div className={`flex items-center gap-4 mb-3 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <milestone.icon className="h-6 w-6 text-primary" />
                      </div>
                      <span className="text-2xl font-bold text-gradient">{milestone.year}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-sm text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
                
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block z-10" />
                
                <div className="md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
