import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation";
import { Award, CheckCircle, FileCheck, Shield, BadgeCheck, Medal } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CertificationsSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const [hoveredCert, setHoveredCert] = useState<number | null>(null);
  const { language } = useLanguage();

  const certifications = [
    { icon: Award, title: "ISO 9001:2015", description: language === "ar" ? "نظام إدارة الجودة" : "Quality Management System", color: "bg-blue-500" },
    { icon: Shield, title: "ISO 45001:2018", description: language === "ar" ? "الصحة والسلامة المهنية" : "Occupational Health & Safety", color: "bg-green-500" },
    { icon: FileCheck, title: "ISO 14001:2015", description: language === "ar" ? "الإدارة البيئية" : "Environmental Management", color: "bg-emerald-500" },
    { icon: BadgeCheck, title: language === "ar" ? "أرامكو السعودية" : "Saudi Aramco", description: language === "ar" ? "مقاول معتمد" : "Approved Contractor", color: "bg-cyan-500" },
    { icon: Medal, title: language === "ar" ? "وزارة الشؤون البلدية" : "MOMRA", description: language === "ar" ? "تصنيف الدرجة الأولى" : "Grade A Classification", color: "bg-purple-500" },
    { icon: CheckCircle, title: language === "ar" ? "معتمد من هيئة الطيران" : "GACA Approved", description: language === "ar" ? "معتمد لقطاع الطيران" : "Aviation Sector Certified", color: "bg-indigo-500" },
  ];

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-background relative overflow-hidden" data-testid="section-certifications">
      <div 
        className="absolute top-1/3 -left-48 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"
        style={{ transform: `translateY(${offset * 0.2}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            {language === "ar" ? "ضمان الجودة" : "Quality Assured"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            {language === "ar" ? "الشهادات و" : "Certifications & "}<span className="text-gradient">{language === "ar" ? "الاعتمادات" : "Accreditations"}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "ar" ? "تميز معترف به من خلال المعايير الدولية والاعتمادات المحلية" : "Recognized excellence through international standards and local approvals"}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              className={`group relative p-6 rounded-2xl text-center cursor-pointer transition-all duration-700 stagger-${(index % 5) + 1}`}
              onMouseEnter={() => setHoveredCert(index)}
              onMouseLeave={() => setHoveredCert(null)}
              style={{
                transform: hoveredCert === index ? 'translateY(-12px) scale(1.05)' : 'translateY(0) scale(1)',
              }}
            >
              <div className="absolute inset-0 rounded-2xl glass-card opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className={`w-16 h-16 mx-auto rounded-2xl ${cert.color} bg-opacity-20 flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                  <cert.icon className={`h-8 w-8 ${cert.color.replace('bg-', 'text-')}`} />
                </div>
                <h3 className="font-semibold text-sm mb-1">{cert.title}</h3>
                <p className="text-xs text-muted-foreground">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
