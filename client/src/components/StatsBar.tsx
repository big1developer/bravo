import { useEffect, useState } from "react";
import { Building2, Users, Wallet, Layers } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/contexts/LanguageContext";

interface StatItemProps {
  icon: typeof Building2;
  value: number;
  suffix: string;
  label: string;
  delay?: number;
  index: number;
}

function StatItem({ icon: Icon, value, suffix, label, delay = 0, index }: StatItemProps) {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useScrollAnimation(0.3);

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
      ref={ref as any}
      className={`flex flex-col items-center text-center p-4 md:p-6 lg:p-8 group transition-all duration-700 hover:bg-primary/5 rounded-2xl reveal-on-scroll ${isVisible ? 'visible' : ''} stagger-${index + 1}`}
      data-testid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="relative w-18 h-18 mb-4">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
        <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 backdrop-blur-sm border border-primary/10 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg group-hover:shadow-primary/20">
          <Icon className="h-8 w-8 text-primary transition-all duration-500 group-hover:scale-110" />
        </div>
      </div>
      <div className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-1 md:mb-2 transition-all duration-300 group-hover:text-primary">
        <span className="tabular-nums">{count}</span>{suffix}
      </div>
      <div className="text-sm text-muted-foreground font-medium tracking-wide">{label}</div>
    </div>
  );
}

export default function StatsBar() {
  const { t } = useLanguage();
  
  const stats = [
    { icon: Building2, value: 30, suffix: "+", label: t("stats.years") },
    { icon: Wallet, value: 500, suffix: "M+", label: t("stats.revenue") },
    { icon: Users, value: 3000, suffix: "+", label: t("stats.employees") },
    { icon: Layers, value: 5, suffix: "", label: t("whyBravo.coreSectors") },
  ];

  return (
    <section className="relative py-6 md:py-8 bg-card/30 backdrop-blur-xl border-y border-border/30" data-testid="section-stats">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-blue-500/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-1 md:gap-2">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} {...stat} delay={i * 150} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
