import { Card } from "@/components/ui/card";
import { Lightbulb, TrendingUp, Users, Award, Clock, Target } from "lucide-react";
import { useEffect, useState, useRef } from "react";

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
}

function AnimatedNumber({ value, suffix = "" }: AnimatedNumberProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 2000;
    const steps = 60;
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
    <span ref={ref} className="font-display text-4xl md:text-5xl font-bold">
      {count}{suffix}
    </span>
  );
}

export default function UniqueSection() {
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
    <section className="py-16 md:py-24 bg-background relative overflow-hidden" data-testid="section-unique">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5" />
      <div className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Makes Bravo Unique
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three decades of excellence, innovation, and commitment to quality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              className="p-6 text-center group hover:-translate-y-2 transition-all duration-500 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:shadow-xl hover:shadow-primary/5"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/10 flex items-center justify-center mx-auto mb-4 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/10">
                <feature.icon className="h-8 w-8 text-primary transition-transform duration-500 group-hover:rotate-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 bg-gradient-to-br from-primary via-primary to-blue-600 text-primary-foreground overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
              <p className="opacity-70">Revenue generated over the past 5 years, demonstrating consistent growth and market trust.</p>
            </div>
          </Card>

          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50 group hover:bg-card transition-all duration-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center transition-all duration-500 group-hover:scale-110">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Human Capital</h3>
            </div>
            <div className="mb-4 text-foreground">
              <AnimatedNumber value={3000} suffix="+" />
              <span className="text-lg ml-2 text-muted-foreground">Employees</span>
            </div>
            <div className="space-y-3">
              {employeeDistribution.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium">{item.percentage}%</span>
                    </div>
                    <div className="h-2 bg-muted/50 rounded-full overflow-hidden backdrop-blur-sm">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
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
