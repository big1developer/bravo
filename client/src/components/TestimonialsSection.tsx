import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { Building2, GraduationCap, Hospital, Shield, Landmark, Factory } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TestimonialsSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const mouse = useMousePosition();
  const { language, isRTL } = useLanguage();

  const clientSectors = [
    {
      icon: Landmark,
      title: language === "ar" ? "الجهات الحكومية" : "Government Entities",
      description: language === "ar" 
        ? "وزارة الداخلية، وزارة الدفاع، وزارة التعليم"
        : "Ministry of Interior, Ministry of Defense, Ministry of Education",
    },
    {
      icon: GraduationCap,
      title: language === "ar" ? "المؤسسات التعليمية" : "Educational Institutions",
      description: language === "ar"
        ? "جامعة الأميرة نورة، جامعة الملك سعود، المدارس الحكومية"
        : "Princess Noura University, King Saud University, Public Schools",
    },
    {
      icon: Hospital,
      title: language === "ar" ? "قطاع الرعاية الصحية" : "Healthcare Sector",
      description: language === "ar"
        ? "المستشفيات الحكومية، المراكز الطبية، العيادات التخصصية"
        : "Government Hospitals, Medical Centers, Specialty Clinics",
    },
    {
      icon: Shield,
      title: language === "ar" ? "القطاع العسكري" : "Military Sector",
      description: language === "ar"
        ? "مدينة الملك فهد العسكرية، القواعد العسكرية، المنشآت الأمنية"
        : "King Fahd Military City, Military Bases, Security Facilities",
    },
    {
      icon: Building2,
      title: language === "ar" ? "القطاع الرياضي" : "Sports Sector",
      description: language === "ar"
        ? "نادي النصر، الملاعب الرياضية، المنشآت الأولمبية"
        : "Al-Nassr FC, Sports Stadiums, Olympic Facilities",
    },
    {
      icon: Factory,
      title: language === "ar" ? "القطاع الصناعي" : "Industrial Sector",
      description: language === "ar"
        ? "المصانع، المستودعات، المنشآت الصناعية الكبرى"
        : "Factories, Warehouses, Major Industrial Facilities",
    },
  ];

  return (
    <section 
      ref={parallaxRef as any} 
      className="py-12 md:py-20 lg:py-32 bg-muted/20 relative overflow-hidden"
      data-testid="section-clients"
    >
      <div 
        className="absolute top-1/4 -right-48 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"
        style={{ transform: `translateY(${offset * 0.25}px)` }}
      />
      <div 
        className="absolute bottom-1/4 -left-32 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]"
        style={{ transform: `translate(${mouse.x * 15}px, ${mouse.y * 15}px)` }}
      />

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-12 md:mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            {language === "ar" ? "شركاء النجاح" : "Partners in Success"}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-5">
            {language === "ar" ? "عملاؤنا الكرام" : "Our Valued Clients"}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "ar" 
              ? "نفخر بخدمة أبرز المؤسسات الحكومية والخاصة في المملكة العربية السعودية"
              : "Proudly serving leading government and private institutions across Saudi Arabia"
            }
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {clientSectors.map((sector, index) => (
            <Card 
              key={sector.title}
              className={`p-5 md:p-6 bg-card/30 backdrop-blur-xl border-border/30 hover:bg-card/60 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 group hover:-translate-y-2 stagger-${(index % 5) + 1} ${isRTL ? 'text-right' : ''}`}
              data-testid={`card-client-sector-${index}`}
            >
              <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/10 flex items-center justify-center shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <sector.icon className="h-6 w-6 md:h-7 md:w-7 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base md:text-lg font-semibold text-foreground mb-2">{sector.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{sector.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
