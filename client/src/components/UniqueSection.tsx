import { Card } from "@/components/ui/card";
import { CheckCircle, Lightbulb, TrendingUp, Users, Award, Clock, Target, Zap } from "lucide-react";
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
    { label: "Site Engineers", percentage: 10, color: "bg-accent" },
    { label: "Project Managers", percentage: 8, color: "bg-chart-3" },
    { label: "Technical Staff", percentage: 35, color: "bg-chart-4" },
    { label: "Operations", percentage: 43, color: "bg-chart-5" },
  ];

  return (
    <section className="py-16 md:py-24 bg-background" data-testid="section-unique">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-3">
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
          {features.map((feature) => (
            <Card key={feature.title} className="p-6 text-center group hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="h-8 w-8" />
              <h3 className="text-xl font-semibold">Company Growth</h3>
            </div>
            <div className="mb-4">
              <AnimatedNumber value={500} suffix="M+" />
              <span className="text-lg ml-2 opacity-90">SAR</span>
            </div>
            <p className="opacity-80">Revenue generated over the past 5 years, demonstrating consistent growth and market trust.</p>
          </Card>

          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <Users className="h-8 w-8 text-accent" />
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
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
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
