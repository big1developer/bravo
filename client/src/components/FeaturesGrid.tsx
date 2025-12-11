import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { Clock, Shield, Users, Zap, HeartHandshake, TrendingUp, Award, Target } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function FeaturesGrid() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.1);
  const mouse = useMousePosition();
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const { language, isRTL } = useLanguage();

  const features = [
    { icon: Clock, title: language === "ar" ? "دعم على مدار الساعة" : "24/7 Support", description: language === "ar" ? "خدمات استجابة للطوارئ والدعم على مدار الساعة" : "Round-the-clock emergency response and support services", stat: "24/7" },
    { icon: Shield, title: language === "ar" ? "السلامة أولاً" : "Safety First", description: language === "ar" ? "التزام بعدم وقوع حوادث مع بروتوكولات سلامة شاملة" : "Zero-incident commitment with comprehensive safety protocols", stat: "0" },
    { icon: Users, title: language === "ar" ? "فريق خبير" : "Expert Team", description: language === "ar" ? "محترفون ذوو مهارات عالية مع عقود من الخبرة" : "Highly skilled professionals with decades of experience", stat: "3K+" },
    { icon: Zap, title: language === "ar" ? "استجابة سريعة" : "Fast Response", description: language === "ar" ? "تعبئة سريعة لاحتياجات الصيانة العاجلة" : "Quick mobilization for urgent maintenance needs", stat: "<2h" },
    { icon: HeartHandshake, title: language === "ar" ? "تركيز على العميل" : "Client Focused", description: language === "ar" ? "حلول مخصصة تلبي متطلبات العملاء المحددة" : "Tailored solutions meeting specific client requirements", stat: "100%" },
    { icon: TrendingUp, title: language === "ar" ? "نمو مثبت" : "Proven Growth", description: language === "ar" ? "توسع وتحسين مستمر عاماً بعد عام" : "Consistent year-over-year expansion and improvement", stat: "15%" },
    { icon: Award, title: language === "ar" ? "حائز على جوائز" : "Award Winning", description: language === "ar" ? "تميز معترف به في صناعة المقاولات" : "Recognized excellence in the contracting industry", stat: "50+" },
    { icon: Target, title: language === "ar" ? "رؤية 2030" : "Vision 2030", description: language === "ar" ? "متوافق مع التحول الوطني للمملكة العربية السعودية" : "Aligned with Saudi Arabia's national transformation", stat: "2030" },
  ];

  return (
    <section ref={parallaxRef as any} className="py-12 md:py-20 lg:py-32 bg-muted/20 relative overflow-hidden content-auto" data-testid="section-features-grid">
      <div 
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
      />
      <div 
        className="absolute bottom-1/4 -right-48 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]"
        style={{ transform: `translate(${mouse.x * 25}px, ${mouse.y * 25}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            {language === "ar" ? "لماذا برافو" : "Why Bravo"}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-5">
            {language === "ar" ? "ميزتنا " : "Our "}<span className="text-gradient">{language === "ar" ? "التنافسية" : "Competitive Edge"}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative rounded-2xl p-6 cursor-pointer transition-all duration-700 stagger-${(index % 5) + 1}`}
              onMouseEnter={() => setHoveredFeature(index)}
              onMouseLeave={() => setHoveredFeature(null)}
              style={{
                transform: hoveredFeature === index ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
            >
              <div className="absolute inset-0 rounded-2xl glass-card opacity-50 group-hover:opacity-100 transition-all duration-500" />
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className={`relative ${isRTL ? 'text-right' : ''}`}>
                <div className={`flex items-start justify-between mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-2xl font-bold text-gradient tabular-nums">{feature.stat}</span>
                </div>
                <h3 className="font-semibold mb-2 transition-colors group-hover:text-primary">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
