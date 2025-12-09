import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.sectors": "Sectors",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.getQuote": "Get Quote",
    "hero.tagline": "Building Excellence Since 1991",
    "hero.title": "Bravo Contracting & Maintenance",
    "hero.subtitle": "Premier integrated facility services across the Kingdom of Saudi Arabia. From construction to security, we deliver comprehensive solutions aligned with Vision 2030.",
    "hero.exploreServices": "Explore Services",
    "hero.contactUs": "Contact Us",
    "stats.years": "Years Experience",
    "stats.projects": "Projects Completed",
    "stats.clients": "Satisfied Clients",
    "stats.employees": "Skilled Employees",
    "sectors.title": "Our Core Sectors",
    "sectors.subtitle": "Comprehensive solutions across five specialized divisions",
    "sectors.contracting": "Contracting Sector",
    "sectors.facilities": "Facilities Management",
    "sectors.maintenance": "Maintenance & Operation",
    "sectors.specialized": "Specialized Projects",
    "sectors.security": "Private Security",
    "sectors.learnMore": "Learn More",
    "about.title": "About Bravo",
    "about.subtitle": "Over three decades of excellence in contracting and maintenance",
    "about.established": "Established 1991",
    "about.headquarters": "Riyadh, Saudi Arabia",
    "cta.readyToStart": "Ready to Discuss Your Project?",
    "cta.description": "Our team is ready to help you find the right solution for your specific needs.",
    "cta.contactUs": "Contact Us",
    "footer.rights": "All rights reserved",
    "footer.description": "Premier integrated facility services across the Kingdom of Saudi Arabia since 1991.",
    "language": "العربية",
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.sectors": "القطاعات",
    "nav.projects": "المشاريع",
    "nav.contact": "اتصل بنا",
    "nav.getQuote": "طلب عرض سعر",
    "hero.tagline": "نبني التميز منذ عام 1991",
    "hero.title": "شركة برافو للمقاولات والصيانة",
    "hero.subtitle": "خدمات المرافق المتكاملة الرائدة في جميع أنحاء المملكة العربية السعودية. من البناء إلى الأمن، نقدم حلولاً شاملة تتوافق مع رؤية 2030.",
    "hero.exploreServices": "استكشف خدماتنا",
    "hero.contactUs": "اتصل بنا",
    "stats.years": "سنوات الخبرة",
    "stats.projects": "مشاريع منجزة",
    "stats.clients": "عملاء راضون",
    "stats.employees": "موظفين مهرة",
    "sectors.title": "قطاعاتنا الرئيسية",
    "sectors.subtitle": "حلول شاملة عبر خمسة أقسام متخصصة",
    "sectors.contracting": "قطاع المقاولات",
    "sectors.facilities": "إدارة المرافق",
    "sectors.maintenance": "الصيانة والتشغيل",
    "sectors.specialized": "المشاريع المتخصصة",
    "sectors.security": "الأمن الخاص",
    "sectors.learnMore": "اعرف المزيد",
    "about.title": "عن برافو",
    "about.subtitle": "أكثر من ثلاثة عقود من التميز في المقاولات والصيانة",
    "about.established": "تأسست عام 1991",
    "about.headquarters": "الرياض، المملكة العربية السعودية",
    "cta.readyToStart": "هل أنت مستعد لمناقشة مشروعك؟",
    "cta.description": "فريقنا مستعد لمساعدتك في إيجاد الحل المناسب لاحتياجاتك.",
    "cta.contactUs": "اتصل بنا",
    "footer.rights": "جميع الحقوق محفوظة",
    "footer.description": "خدمات المرافق المتكاملة الرائدة في المملكة العربية السعودية منذ عام 1991.",
    "language": "English",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("language") as Language;
      return saved || "en";
    }
    return "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === "ar";

  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language, isRTL]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
