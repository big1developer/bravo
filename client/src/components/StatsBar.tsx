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
    <div ref={ref} className="flex flex-col items-center text-center p-6" data-testid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-4">
        <Icon className="h-7 w-7 text-accent" />
      </div>
      <div className="font-display text-3xl md:text-4xl font-bold text-foreground mb-1">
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
    <section className="bg-card border-y border-border" data-testid="section-stats">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} {...stat} delay={i * 200} />
          ))}
        </div>
      </div>
    </section>
  );
}
