import { Building, Shield, Scale, BookOpen, Landmark, Plane, GraduationCap, Trophy } from "lucide-react";
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ClientsSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const [hoveredClient, setHoveredClient] = useState<number | null>(null);
  const { language } = useLanguage();

  const clients = [
    { id: 1, name: language === "ar" ? "وزارة الدفاع" : "Ministry of Defense", icon: Shield },
    { id: 2, name: language === "ar" ? "القوات الجوية الملكية السعودية" : "Royal Saudi Air Force", icon: Plane },
    { id: 3, name: language === "ar" ? "وزارة الداخلية" : "Ministry of Interior", icon: Shield },
    { id: 4, name: language === "ar" ? "وزارة العدل" : "Ministry of Justice", icon: Scale },
    { id: 5, name: language === "ar" ? "وزارة المالية" : "Ministry of Finance", icon: Landmark },
    { id: 6, name: language === "ar" ? "وزارة التعليم العالي" : "Ministry of Higher Education", icon: BookOpen },
    { id: 7, name: language === "ar" ? "وزارة الرياضة" : "Ministry of Sports", icon: Trophy },
    { id: 8, name: language === "ar" ? "الخطوط السعودية" : "Saudi Airlines", icon: Plane },
    { id: 9, name: language === "ar" ? "جامعة الأميرة نورة" : "Princess Noura University", icon: GraduationCap },
    { id: 10, name: language === "ar" ? "جامعة الملك عبدالعزيز" : "King Abdulaziz University", icon: GraduationCap },
    { id: 11, name: language === "ar" ? "جامعة حائل" : "Hail University", icon: GraduationCap },
    { id: 12, name: language === "ar" ? "جامعة جازان" : "Jazan University", icon: GraduationCap },
  ];

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-muted/20 relative overflow-hidden" data-testid="section-clients">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div 
        className="absolute top-1/3 -right-32 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px]"
        style={{ transform: `translateY(${offset * 0.2}px)` }}
      />
      <div 
        className="absolute bottom-1/3 -left-32 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[80px]"
        style={{ transform: `translateY(${offset * -0.15}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            {language === "ar" ? "ثقة عملائنا" : "Trusted By"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            {language === "ar" ? "عملاؤنا " : "Our Valued "}<span className="text-gradient">{language === "ar" ? "الكرام" : "Clients"}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "ar" ? "نخدم المؤسسات الحكومية والمنظمات الخاصة في جميع أنحاء المملكة" : "Serving government institutions and private organizations across Saudi Arabia"}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {clients.map((client, index) => (
            <div
              key={client.id}
              className={`group flex flex-col items-center justify-center p-6 rounded-2xl bg-card/20 backdrop-blur-xl border border-border/20 hover:bg-card/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 cursor-pointer stagger-${(index % 5) + 1}`}
              style={{ 
                transform: hoveredClient === client.id ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
              onMouseEnter={() => setHoveredClient(client.id)}
              onMouseLeave={() => setHoveredClient(null)}
              data-testid={`client-${client.id}`}
            >
              <div className="relative w-16 h-16 mb-4">
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-muted to-muted/50 backdrop-blur-sm border border-border/50 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/10 group-hover:border-primary/30">
                  <client.icon className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-all duration-500 group-hover:scale-110" />
                </div>
              </div>
              <span className="text-xs text-center text-muted-foreground group-hover:text-foreground transition-colors duration-300 font-medium leading-tight">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
