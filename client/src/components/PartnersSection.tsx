import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { Handshake, Globe, Building2, Factory, Landmark, Truck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function PartnersSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.06);
  const mouse = useMousePosition();
  const { language } = useLanguage();

  const partners = [
    { icon: Globe, name: language === "ar" ? "مجموعة تشييد المطارات الصينية" : "China Airport Construction Group (CACC)" },
    { icon: Handshake, name: language === "ar" ? "الشركة العربية القابضة" : "The Arab Holding Company (APH)" },
  ];

  return (
    <section ref={parallaxRef as any} className="py-16 md:py-24 bg-gradient-to-br from-primary via-primary to-blue-600 relative overflow-hidden" data-testid="section-partners">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
      <div 
        className="absolute top-1/4 -right-32 w-[400px] h-[400px] rounded-full bg-white/5 blur-[100px]"
        style={{ transform: `translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-12 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-white/70 font-semibold text-sm uppercase tracking-widest mb-4">
            {language === "ar" ? "شراكات استراتيجية" : "Strategic Partnerships"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {language === "ar" ? "نعمل مع قادة الصناعة" : "Working With Industry Leaders"}
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-2xl mx-auto">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className={`group flex flex-col items-center justify-center p-8 min-w-[200px] rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 cursor-pointer hover:-translate-y-2 stagger-${(index % 5) + 1}`}
            >
              <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-3 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <partner.icon className="h-7 w-7 text-white/80" />
              </div>
              <span className="text-sm text-white/70 font-medium text-center group-hover:text-white transition-colors">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
