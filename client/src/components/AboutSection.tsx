import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Target, Eye, Gem, Users, Award, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";

interface AboutSectionProps {
  showFull?: boolean;
}

export default function AboutSection({ showFull = false }: AboutSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.1);
  const mouse = useMousePosition();

  const values = [
    { icon: Gem, label: "Transparency & Integrity" },
    { icon: Users, label: "Professionalism & Teamwork" },
    { icon: Award, label: "Empowering Creative Minds" },
    { icon: TrendingUp, label: "Raising Sector Standards" },
  ];

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-background relative overflow-hidden" data-testid="section-about">
      <div 
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent"
        style={{ transform: `translateX(${offset * 0.1}px)` }}
      />
      <div 
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]"
        style={{ transform: `translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div 
            ref={titleRef as any}
            className={`reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Building Excellence Since{" "}
              <span className="text-gradient">1991</span>
            </h2>
            <div className="space-y-5 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                Bravo Trading & Contracting Company was established in 1412 AH / 1991 AD, 
                a leading Saudi national company operating in maintenance, operation, 
                cleaning, contracting, and private security services.
              </p>
              <p className="leading-relaxed">
                Our scope includes civil, mechanical, electrical work, landscape development, 
                generators, HVAC, sewage station work, water desalination, fencing, and more.
              </p>
            </div>

            {!showFull && (
              <Link href="/about">
                <Button 
                  className="mt-8 group transition-all duration-500 hover:shadow-lg hover:shadow-primary/20" 
                  size="lg" 
                  data-testid="button-learn-more"
                >
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { icon: Eye, title: "Our Vision", color: "primary", text: "Leadership and innovation in the service sector, qualitative operational works, and elevating the standards of the sector." },
              { icon: Target, title: "Our Mission", color: "blue", text: "Empowering capabilities and talents to work on qualitative operational models, aligned with Vision 2030." },
            ].map((item, index) => (
              <Card 
                key={item.title}
                className={`p-6 bg-card/30 backdrop-blur-xl border-border/30 hover:bg-card/60 hover:shadow-xl hover:shadow-${item.color === 'primary' ? 'primary' : 'blue-500'}/10 transition-all duration-500 group hover:-translate-y-2 stagger-${index + 1}`}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/10 flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <item.icon className={`h-6 w-6 ${item.color === 'primary' ? 'text-primary' : 'text-blue-500'}`} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </Card>
            ))}
          </div>
        </div>

        {showFull && (
          <>
            <div className="mt-20 pt-16 border-t border-border/30">
              <h3 className="text-2xl font-bold text-foreground mb-10 text-center">Our Core Values</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {values.map((value, index) => (
                  <Card 
                    key={value.label} 
                    className={`p-6 text-center bg-card/30 backdrop-blur-xl border-border/30 hover:bg-card/60 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 group hover:-translate-y-2 stagger-${index + 1}`}
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/10 flex items-center justify-center mx-auto mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <value.icon className="h-7 w-7 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{value.label}</span>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="mt-16 p-8 md:p-12 bg-gradient-to-br from-primary via-primary to-blue-600 text-primary-foreground overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div 
                className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl"
                style={{ transform: `translate(${mouse.x * 40}px, ${mouse.y * 40}px)` }}
              />
              <div className="relative max-w-3xl mx-auto text-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-6">Chairman's Message</h3>
                <blockquote className="text-lg md:text-xl leading-relaxed opacity-90 italic">
                  "At Bravo, we are committed to delivering excellence in every project. 
                  Our journey of over 30 years reflects our dedication to quality, innovation, 
                  and client satisfaction. As we align with Vision 2030, we continue to raise 
                  the standards of the contracting and maintenance sector in the Kingdom."
                </blockquote>
                <div className="mt-8 pt-6 border-t border-primary-foreground/20">
                  <span className="font-semibold text-lg">Chairman, Bravo Group</span>
                </div>
              </div>
            </Card>
          </>
        )}
      </div>
    </section>
  );
}
