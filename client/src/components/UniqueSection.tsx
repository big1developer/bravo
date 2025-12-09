import { Card } from "@/components/ui/card";
import { Lightbulb, TrendingUp, Users, Award, Clock, Target } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
}

function AnimatedNumber({ value, suffix = "" }: AnimatedNumberProps) {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useScrollAnimation(0.3);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 2500;
    const steps = 80;
    const increment = value / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [isVisible, value]);

  return (
    <span ref={ref as any} className="font-display text-4xl md:text-5xl font-bold tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function UniqueSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.1);
  const mouse = useMousePosition();

  const features = [
    {
      icon: Award,
      title: "Professional Services",
      description: "Delivering highest quality within planned timelines with strict adherence to industry standards.",
    },
    {
      icon: Lightbulb,
      title: "Innovative Solutions",
      description: "Exceptional unique solutions that make Bravo the best choice for complex projects.",
    },
    {
      icon: Clock,
      title: "On-Time Delivery",
      description: "Consistent track record of completing projects within schedule and budget.",
    },
    {
      icon: Target,
      title: "Vision 2030 Aligned",
      description: "Contributing to Kingdom's transformation through sustainable practices and excellence.",
    },
  ];

  const employeeDistribution = [
    { label: "Executive", percentage: 4, color: "bg-primary" },
    { label: "Site Engineers", percentage: 10, color: "bg-blue-400" },
    { label: "Project Managers", percentage: 8, color: "bg-cyan-500" },
    { label: "Technical Staff", percentage: 35, color: "bg-teal-500" },
    { label: "Operations", percentage: 43, color: "bg-slate-500" },
  ];

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-background relative overflow-hidden" data-testid="section-unique">
      <div 
        className="absolute top-1/4 -left-48 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] animate-morph"
        style={{ transform: `translateY(${offset * 0.3}px) translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
      />
      <div 
        className="absolute bottom-1/4 -right-48 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px] animate-morph"
        style={{ animationDelay: "4s", transform: `translateY(${offset * -0.2}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 md:mb-20 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            What Makes <span className="text-gradient">Bravo Unique</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three decades of excellence, innovation, and commitment to quality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              className={`p-6 text-center group transition-all duration-700 bg-card/30 backdrop-blur-xl border-border/30 hover:bg-card/60 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 stagger-${index + 1} reveal-on-scroll`}
            >
              <div className="relative w-16 h-16 mx-auto mb-5">
                <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="relative w-16 h-16 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 backdrop-blur-sm border border-primary/10 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <feature.icon className="h-8 w-8 text-primary transition-transform duration-500 group-hover:scale-110" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2 transition-colors group-hover:text-primary">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 bg-gradient-to-br from-primary via-primary to-blue-600 text-primary-foreground overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div 
              className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/5 blur-2xl transition-transform duration-700"
              style={{ transform: `translate(${mouse.x * 30}px, ${mouse.y * 30}px)` }}
            />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Company Growth</h3>
              </div>
              <div className="mb-4">
                <AnimatedNumber value={500} suffix="M+" />
                <span className="text-lg ml-2 opacity-80">SAR</span>
              </div>
              <p className="opacity-70 leading-relaxed">Revenue generated over the past 5 years, demonstrating consistent growth and market trust.</p>
            </div>
          </Card>

          <Card className="p-8 bg-card/30 backdrop-blur-xl border-border/30 group hover:bg-card/60 transition-all duration-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/10 flex items-center justify-center transition-all duration-500 group-hover:scale-110">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Human Capital</h3>
            </div>
            <div className="mb-6 text-foreground">
              <AnimatedNumber value={3000} suffix="+" />
              <span className="text-lg ml-2 text-muted-foreground">Employees</span>
            </div>
            <div className="space-y-4">
              {employeeDistribution.map((item, index) => (
                <div key={item.label} className={`stagger-${index + 1}`}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium tabular-nums">{item.percentage}%</span>
                  </div>
                  <div className="h-2 bg-muted/30 rounded-full overflow-hidden backdrop-blur-sm">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out`}
                      style={{ 
                        width: `${item.percentage}%`,
                        transitionDelay: `${index * 150}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
