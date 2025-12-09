import { useEffect, useState, useRef } from "react";
import { Building2, Users, Wallet, Layers } from "lucide-react";

interface StatItemProps {
  icon: typeof Building2;
  value: number;
  suffix: string;
  label: string;
  delay?: number;
}

function StatItem({ icon: Icon, value, suffix, label, delay = 0 }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const timeout = setTimeout(() => {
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
    }, delay);
    return () => clearTimeout(timeout);
  }, [isVisible, value, delay]);

  return (
    <div 
      ref={ref} 
      className="flex flex-col items-center text-center p-6 md:p-8 group transition-all duration-500 hover:bg-primary/5 rounded-lg" 
      data-testid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/10 flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20">
        <Icon className="h-8 w-8 text-primary transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="font-display text-3xl md:text-4xl font-bold text-foreground mb-1 transition-all duration-300">
        {count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground font-medium">{label}</div>
    </div>
  );
}

export default function StatsBar() {
  const stats = [
    { icon: Building2, value: 30, suffix: "+", label: "Years Experience" },
    { icon: Wallet, value: 500, suffix: "M+", label: "SAR Revenue (5 Years)" },
    { icon: Users, value: 3000, suffix: "+", label: "Employees" },
    { icon: Layers, value: 5, suffix: "", label: "Core Sectors" },
  ];

  return (
    <section className="relative bg-card/50 backdrop-blur-md border-y border-border/50" data-testid="section-stats">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} {...stat} delay={i * 200} />
          ))}
        </div>
      </div>
    </section>
  );
}
