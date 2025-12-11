import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

import constructionImage from "@assets/generated_images/construction_equipment_action_shot.png";
import electricalImage from "@assets/generated_images/electrical_panel_installation.png";
import landscapingImage from "@assets/generated_images/landscaping_project_showcase.png";

export default function NewsSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const { language, isRTL } = useLanguage();

  const news = [
    {
      id: 1,
      image: constructionImage,
      category: language === "ar" ? "أخبار الشركة" : "Company News",
      date: language === "ar" ? "5 ديسمبر 2024" : "Dec 5, 2024",
      title: language === "ar" ? "برافو تفوز بعقد بنية تحتية كبير" : "Bravo Awarded Major Infrastructure Contract",
      excerpt: language === "ar" ? "نعلن بفخر عن اتفاقية جديدة متعددة السنوات مع وزارة النقل." : "We are proud to announce a new multi-year agreement with the Ministry of Transport.",
    },
    {
      id: 2,
      image: electricalImage,
      category: language === "ar" ? "المشاريع" : "Projects",
      date: language === "ar" ? "28 نوفمبر 2024" : "Nov 28, 2024",
      title: language === "ar" ? "إتمام ترقية المباني الذكية" : "Completion of Smart Building Upgrade",
      excerpt: language === "ar" ? "تسليم ناجح لأنظمة أتمتة متطورة لمنشأة حكومية كبرى." : "Successfully delivered state-of-the-art automation systems for a major government facility.",
    },
    {
      id: 3,
      image: landscapingImage,
      category: language === "ar" ? "الاستدامة" : "Sustainability",
      date: language === "ar" ? "15 نوفمبر 2024" : "Nov 15, 2024",
      title: language === "ar" ? "إطلاق المبادرة الخضراء" : "Green Initiative Launch",
      excerpt: language === "ar" ? "تقديم ممارسات صديقة للبيئة تتوافق مع أهداف الاستدامة لرؤية السعودية 2030." : "Introducing eco-friendly practices aligned with Saudi Vision 2030 sustainability goals.",
    },
  ];

  return (
    <section ref={parallaxRef as any} className="py-12 md:py-20 lg:py-32 bg-background relative overflow-hidden" data-testid="section-news">
      <div 
        className="absolute top-1/4 -left-48 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"
        style={{ transform: `translateY(${offset * 0.2}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-on-scroll ${titleVisible ? 'visible' : ''} ${isRTL ? 'md:flex-row-reverse' : ''}`}
        >
          <div className={isRTL ? 'text-right' : ''}>
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              {language === "ar" ? "آخر التحديثات" : "Latest Updates"}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              {language === "ar" ? "الأخبار و" : "News & "}<span className="text-gradient">{language === "ar" ? "المستجدات" : "Insights"}</span>
            </h2>
          </div>
          <Button variant="outline" className="group glass border-border/30 hover:border-primary/30" data-testid="button-view-all-news">
            {language === "ar" ? "عرض جميع الأخبار" : "View All News"}
            <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {news.map((item, index) => (
            <article
              key={item.id}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 hover:-translate-y-2 stagger-${index + 1}`}
            >
              <div className="absolute inset-0 glass-card opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 rounded-2xl" />
              
              <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'} px-3 py-1 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white text-xs font-medium`}>
                  {item.category}
                </span>
              </div>
              
              <div className={`relative p-6 bg-card/50 backdrop-blur-xl border border-t-0 border-border/30 rounded-b-2xl ${isRTL ? 'text-right' : ''}`}>
                <div className={`flex items-center gap-2 text-sm text-muted-foreground mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Calendar className="h-4 w-4" />
                  {item.date}
                </div>
                <h3 className="font-semibold text-lg mb-2 transition-colors group-hover:text-primary line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
