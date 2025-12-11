import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Target, Eye, Gem, Users, Award, TrendingUp, Crown, Briefcase } from "lucide-react";
import { Link } from "wouter";
import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/contexts/LanguageContext";

interface AboutSectionProps {
  showFull?: boolean;
}

export default function AboutSection({ showFull = false }: AboutSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.1);
  const mouse = useMousePosition();
  const { t, isRTL, language } = useLanguage();

  const values = [
    { icon: Gem, label: language === "ar" ? "الشفافية والنزاهة" : "Transparency & Integrity" },
    { icon: Users, label: language === "ar" ? "الاحترافية والعمل الجماعي" : "Professionalism & Teamwork" },
    { icon: Award, label: language === "ar" ? "تمكين العقول المبدعة" : "Empowering Creative Minds" },
    { icon: TrendingUp, label: language === "ar" ? "رفع معايير القطاع" : "Raising Sector Standards" },
  ];

  const leadership = [
    {
      icon: Crown,
      name: language === "ar" ? "سعد محمد المالكي" : "Saad Mohammed Al-Maliki",
      role: language === "ar" ? "رئيس مجلس الإدارة" : "Chairman of the Board",
      description: language === "ar" 
        ? "يقود رؤية الشركة الاستراتيجية ويوجه مجلس الإدارة نحو تحقيق أهداف رؤية 2030"
        : "Leads the company's strategic vision and guides the board towards achieving Vision 2030 goals"
    },
    {
      icon: Briefcase,
      name: language === "ar" ? "م. رضا محمد السيد جويلي" : "Eng. Reda Mohamed El Sayed Gewil",
      role: language === "ar" ? "الرئيس التنفيذي" : "Chief Executive Officer",
      description: language === "ar"
        ? "يشرف على العمليات اليومية ويقود التميز التشغيلي عبر جميع قطاعات الأعمال"
        : "Oversees daily operations and drives operational excellence across all business sectors"
    },
  ];

  const visionMission = [
    { 
      icon: Eye, 
      title: language === "ar" ? "رؤيتنا" : "Our Vision", 
      color: "primary", 
      text: language === "ar" 
        ? "الريادة والابتكار في قطاع الخدمات، والأعمال التشغيلية النوعية، ورفع معايير القطاع."
        : "Leadership and innovation in the service sector, qualitative operational works, and elevating the standards of the sector."
    },
    { 
      icon: Target, 
      title: language === "ar" ? "مهمتنا" : "Our Mission", 
      color: "blue", 
      text: language === "ar"
        ? "تمكين القدرات والمواهب للعمل على نماذج تشغيلية نوعية، متوافقة مع رؤية 2030."
        : "Empowering capabilities and talents to work on qualitative operational models, aligned with Vision 2030."
    },
  ];

  return (
    <section ref={parallaxRef as any} className="py-12 md:py-20 lg:py-32 bg-background relative overflow-hidden" data-testid="section-about">
      <div 
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent"
        style={{ transform: `translateX(${offset * 0.1}px)` }}
      />
      <div 
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]"
        style={{ transform: `translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center ${isRTL ? 'lg:grid-flow-dense' : ''}`}>
          <div 
            ref={titleRef as any}
            className={`reveal-on-scroll ${titleVisible ? 'visible' : ''} ${isRTL ? 'text-right lg:col-start-2' : ''}`}
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              {language === "ar" ? "من نحن" : "Who We Are"}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6 leading-tight">
              {t("hero.tagline")}
            </h2>
            <div className="space-y-5 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                {language === "ar" 
                  ? "تأسست شركة برافو للتجارة والمقاولات في عام 1412 هـ / 1991 م، وهي شركة سعودية وطنية رائدة تعمل في مجال الصيانة والتشغيل والتنظيف والمقاولات وخدمات الأمن الخاص."
                  : "Bravo Trading & Contracting Company was established in 1412 AH / 1991 AD, a leading Saudi national company operating in maintenance, operation, cleaning, contracting, and private security services."
                }
              </p>
              <p className="leading-relaxed">
                {language === "ar"
                  ? "يشمل نطاق عملنا الأعمال المدنية والميكانيكية والكهربائية وتطوير المناظر الطبيعية والمولدات والتكييف وأعمال محطات الصرف الصحي وتحلية المياه والسياج والمزيد."
                  : "Our scope includes civil, mechanical, electrical work, landscape development, generators, HVAC, sewage station work, water desalination, fencing, and more."
                }
              </p>
            </div>

            {!showFull && (
              <Link href="/about">
                <Button 
                  className="mt-8 group transition-all duration-500 hover:shadow-lg hover:shadow-primary/20" 
                  size="lg" 
                  data-testid="button-learn-more"
                >
                  {t("sectors.learnMore")}
                  <ArrowRight className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
                </Button>
              </Link>
            )}
          </div>

          <div className={`grid sm:grid-cols-2 gap-5 ${isRTL ? 'lg:col-start-1' : ''}`}>
            {visionMission.map((item, index) => (
              <Card 
                key={item.title}
                className={`p-6 bg-card/30 backdrop-blur-xl border-border/30 hover:bg-card/60 hover:shadow-xl hover:shadow-${item.color === 'primary' ? 'primary' : 'blue-500'}/10 transition-all duration-500 group hover:-translate-y-2 stagger-${index + 1} ${isRTL ? 'text-right' : ''}`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/10 flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${isRTL ? 'mr-auto' : ''}`}>
                  <item.icon className={`h-6 w-6 ${item.color === 'primary' ? 'text-primary' : 'text-blue-500'}`} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </Card>
            ))}
          </div>
        </div>

        {showFull && (
          <>
            <div className="mt-16 md:mt-20 pt-12 md:pt-16 border-t border-border/30">
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-8 md:mb-10 text-center">
                {language === "ar" ? "القيادة التنفيذية" : "Executive Leadership"}
              </h3>
              <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
                {leadership.map((leader, index) => (
                  <Card 
                    key={leader.name} 
                    className={`p-6 md:p-8 bg-card/30 backdrop-blur-xl border-border/30 hover:bg-card/60 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 group hover:-translate-y-2 stagger-${index + 1} ${isRTL ? 'text-right' : ''}`}
                    data-testid={`card-leader-${index}`}
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/10 flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${isRTL ? 'mr-0 ml-auto' : ''}`}>
                      <leader.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h4 className="text-lg font-bold text-foreground mb-1">{leader.name}</h4>
                    <p className="text-primary font-semibold text-sm mb-3">{leader.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{leader.description}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="mt-16 md:mt-20 pt-12 md:pt-16 border-t border-border/30">
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-8 md:mb-10 text-center">
                {language === "ar" ? "قيمنا الأساسية" : "Our Core Values"}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
                {values.map((value, index) => (
                  <Card 
                    key={value.label} 
                    className={`p-4 md:p-6 text-center bg-card/30 backdrop-blur-xl border-border/30 hover:bg-card/60 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 group hover:-translate-y-2 stagger-${index + 1}`}
                  >
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/10 flex items-center justify-center mx-auto mb-3 md:mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <value.icon className="h-6 w-6 md:h-7 md:w-7 text-primary" />
                    </div>
                    <span className="text-xs md:text-sm font-medium text-foreground">{value.label}</span>
                  </Card>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
