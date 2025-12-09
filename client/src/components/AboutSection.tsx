import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Target, Eye, Gem, Users, Award, TrendingUp } from "lucide-react";
import { Link } from "wouter";

interface AboutSectionProps {
  showFull?: boolean;
}

export default function AboutSection({ showFull = false }: AboutSectionProps) {
  const values = [
    { icon: Gem, label: "Transparency & Integrity" },
    { icon: Users, label: "Professionalism & Teamwork" },
    { icon: Award, label: "Empowering Creative Minds" },
    { icon: TrendingUp, label: "Raising Sector Standards" },
  ];

  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden" data-testid="section-about">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Building Excellence Since{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">1991</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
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
                <Button className="mt-8 transition-all duration-300 hover:scale-105" size="lg" data-testid="button-learn-more">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Our Vision</h3>
              <p className="text-sm text-muted-foreground">
                Leadership and innovation in the service sector, qualitative operational works, 
                and elevating the standards of the sector.
              </p>
            </Card>
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/10 flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110">
                <Target className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Our Mission</h3>
              <p className="text-sm text-muted-foreground">
                Empowering capabilities and talents to work on qualitative operational models, 
                aligned with Vision 2030.
              </p>
            </Card>
          </div>
        </div>

        {showFull && (
          <>
            <div className="mt-16 pt-16 border-t border-border/50">
              <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Our Core Values</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {values.map((value, index) => (
                  <Card 
                    key={value.label} 
                    className="p-6 text-center bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group hover:-translate-y-1"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center mx-auto mb-3 transition-all duration-500 group-hover:scale-110">
                      <value.icon className="h-7 w-7 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{value.label}</span>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="mt-16 p-8 md:p-12 bg-gradient-to-br from-primary via-primary to-blue-600 text-primary-foreground overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
              <div className="absolute top-1/4 -right-16 w-32 h-32 rounded-full bg-white/5 blur-2xl" />
              <div className="relative max-w-3xl mx-auto text-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-6">Chairman's Message</h3>
                <blockquote className="text-lg md:text-xl leading-relaxed opacity-90 italic">
                  "At Bravo, we are committed to delivering excellence in every project. 
                  Our journey of over 30 years reflects our dedication to quality, innovation, 
                  and client satisfaction. As we align with Vision 2030, we continue to raise 
                  the standards of the contracting and maintenance sector in the Kingdom."
                </blockquote>
                <div className="mt-6 pt-6 border-t border-primary-foreground/20">
                  <span className="font-semibold">Chairman, Bravo Group</span>
                </div>
              </div>
            </Card>
          </>
        )}
      </div>
    </section>
  );
}
