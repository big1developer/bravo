import { useState } from "react";
import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { Wrench, Zap, Building, Droplets, Wind, TreePine, Shield, Settings, Cog } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ServicesShowcase() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.1);
  const mouse = useMousePosition();
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const { language } = useLanguage();

  const services = [
    { icon: Zap, title: language === "ar" ? "الأعمال الكهربائية" : "Electrical Works", description: language === "ar" ? "تركيبات كهربائية كاملة، لوحات، وأنظمة توزيع الطاقة" : "Complete electrical installations, panels, and power distribution systems", color: "from-yellow-500/20 to-orange-500/10" },
    { icon: Wrench, title: language === "ar" ? "الأعمال الميكانيكية" : "Mechanical Works", description: language === "ar" ? "آلات صناعية، مضخات، مولدات، وأنظمة ميكانيكية" : "Industrial machinery, pumps, generators, and mechanical systems", color: "from-blue-500/20 to-cyan-500/10" },
    { icon: Building, title: language === "ar" ? "الأعمال المدنية" : "Civil Works", description: language === "ar" ? "البناء والتجديد ومشاريع الهندسة الإنشائية" : "Construction, renovation, and structural engineering projects", color: "from-slate-500/20 to-gray-500/10" },
    { icon: Wind, title: language === "ar" ? "أنظمة التكييف" : "HVAC Systems", description: language === "ar" ? "حلول التدفئة والتهوية وتكييف الهواء" : "Heating, ventilation, and air conditioning solutions", color: "from-cyan-500/20 to-teal-500/10" },
    { icon: Droplets, title: language === "ar" ? "السباكة" : "Plumbing", description: language === "ar" ? "أنظمة إمداد المياه والصرف ومعالجة المياه" : "Water supply, drainage, and sewage treatment systems", color: "from-blue-400/20 to-blue-600/10" },
    { icon: TreePine, title: language === "ar" ? "تنسيق الحدائق" : "Landscaping", description: language === "ar" ? "تصميم الحدائق والري وتطوير المساحات الخارجية" : "Garden design, irrigation, and outdoor space development", color: "from-green-500/20 to-emerald-500/10" },
    { icon: Shield, title: language === "ar" ? "أنظمة الأمان" : "Security Systems", description: language === "ar" ? "كاميرات المراقبة والتحكم بالدخول والحلول الأمنية المتكاملة" : "CCTV, access control, and integrated security solutions", color: "from-red-500/20 to-rose-500/10" },
    { icon: Settings, title: language === "ar" ? "المولدات" : "Generators", description: language === "ar" ? "أنظمة الطاقة الاحتياطية وصيانة المولدات" : "Power backup systems and generator maintenance", color: "from-purple-500/20 to-violet-500/10" },
    { icon: Cog, title: language === "ar" ? "الصيانة" : "Maintenance", description: language === "ar" ? "برامج الصيانة الوقائية والتصحيحية" : "Preventive and corrective maintenance programs", color: "from-indigo-500/20 to-blue-500/10" },
  ];

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-background relative overflow-hidden" data-testid="section-services-showcase">
      <div 
        className="absolute top-1/3 -right-48 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px]"
        style={{ transform: `translate(${mouse.x * 30}px, ${mouse.y * 30}px)` }}
      />
      <div 
        className="absolute bottom-1/3 -left-48 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px]"
        style={{ transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            {language === "ar" ? "حلول شاملة" : "Comprehensive Solutions"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            {language === "ar" ? "خدماتنا " : "Our "}<span className="text-gradient">{language === "ar" ? "الفنية" : "Technical Services"}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "ar" ? "حلول متكاملة تغطي كل جوانب إدارة المرافق" : "End-to-end solutions covering every aspect of facility management"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative p-6 rounded-2xl cursor-pointer transition-all duration-700 stagger-${(index % 5) + 1}`}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
              style={{
                transform: hoveredService === index ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
              }}
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="absolute inset-0 rounded-2xl glass-card opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-xl border border-primary/20 flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-primary/20">
                  <service.icon className="h-7 w-7 text-primary transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="text-lg font-semibold mb-2 transition-colors duration-300 group-hover:text-primary">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
