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
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.sectors": "Sectors",
    "nav.projects": "Projects",
    "nav.gallery": "Gallery",
    "nav.careers": "Careers",
    "nav.contact": "Contact",
    "nav.getQuote": "Get Quote",
    "nav.callNow": "Call Now",
    "language": "العربية",

    // Hero Section
    "hero.tagline": "Building Excellence Since 1991",
    "hero.title": "Bravo Contracting",
    "hero.titleHighlight": "& Maintenance",
    "hero.subtitle": "Premier integrated facility services across the Kingdom of Saudi Arabia. From construction to security, we deliver comprehensive solutions aligned with Vision 2030.",
    "hero.exploreServices": "Explore Services",
    "hero.contactUs": "Contact Us",
    "hero.scrollDown": "Scroll to explore",

    // Stats
    "stats.years": "Years Experience",
    "stats.projects": "Projects Completed",
    "stats.clients": "Satisfied Clients",
    "stats.employees": "Skilled Employees",
    "stats.sqm": "Sq.m Managed",
    "stats.revenue": "SAR (5 Years)",

    // Sectors
    "sectors.title": "Our Core Sectors",
    "sectors.subtitle": "Comprehensive solutions across five specialized divisions",
    "sectors.expertise": "Our Expertise",
    "sectors.fiveCore": "Five Core Sectors",
    "sectors.whatWeDo": "What We Do",
    "sectors.comprehensiveSolutions": "Comprehensive Solutions",
    "sectors.eachSector": "Each sector is backed by dedicated teams, specialized equipment, and proven methodologies",
    "sectors.contracting": "Contracting Sector",
    "sectors.contractingDesc": "General contracting, construction, finishing, restoration, infrastructure, and roads.",
    "sectors.facilities": "Facilities Management",
    "sectors.facilitiesDesc": "Global-standard operational models and FM strategies for optimal building performance.",
    "sectors.maintenance": "Maintenance & Operation",
    "sectors.maintenanceDesc": "Electrical, mechanical, civil, agriculture, landscaping, and pest control services.",
    "sectors.specialized": "Specialized Projects",
    "sectors.specializedDesc": "High-technical projects: central A/C, power stations, electricity distribution rooms.",
    "sectors.security": "Private Security",
    "sectors.securityDesc": "Professional manpower and innovative security methods for complete protection.",
    "sectors.learnMore": "Learn More",
    "sectors.requestQuote": "Request Quote",
    "sectors.overview": "Overview",
    "sectors.keyClients": "Key Clients",
    "sectors.services": "Services",
    "sectors.performance": "Performance",

    // Client Types
    "clients.whoWeServe": "Who We Serve",
    "clients.diverseClientele": "Diverse Clientele",
    "clients.trustedBy": "Trusted by organizations across all sectors of the economy",
    "clients.government": "Government",
    "clients.education": "Education",
    "clients.healthcare": "Healthcare",
    "clients.industrial": "Industrial",
    "clients.aviation": "Aviation",
    "clients.residential": "Residential",

    // Process
    "process.howWeWork": "How We Work",
    "process.ourProcess": "Our Process",
    "process.systematicApproach": "A systematic approach ensuring quality delivery on every project",
    "process.consultation": "Consultation",
    "process.consultationDesc": "Understanding your specific requirements and objectives",
    "process.assessment": "Assessment",
    "process.assessmentDesc": "Site evaluation and technical feasibility analysis",
    "process.proposal": "Proposal",
    "process.proposalDesc": "Detailed scope, timeline, and cost estimation",
    "process.execution": "Execution",
    "process.executionDesc": "Professional implementation with quality control",
    "process.handover": "Handover",
    "process.handoverDesc": "Documentation, training, and ongoing support",

    // Why Bravo
    "whyBravo.title": "The Bravo Advantage",
    "whyBravo.subtitle": "Why Bravo",
    "whyBravo.description": "When you partner with Bravo, you get more than a contractor. You get a dedicated team committed to your success, backed by 30+ years of experience.",
    "whyBravo.emergency": "24/7 Emergency Response",
    "whyBravo.professionals": "3000+ Skilled Professionals",
    "whyBravo.safety": "Zero-Incident Safety Record",
    "whyBravo.innovative": "Innovative Solutions",
    "whyBravo.yearsExp": "Years Experience",
    "whyBravo.projectsDelivered": "Projects Delivered",
    "whyBravo.clientRetention": "Client Retention",
    "whyBravo.coreSectors": "Core Sectors",

    // About Page
    "about.title": "About Bravo",
    "about.subtitle": "Over three decades of excellence in contracting and maintenance",
    "about.established": "Established 1991",
    "about.headquarters": "Riyadh, Saudi Arabia",
    "about.ourStory": "Our Story",
    "about.companyOverview": "Company Overview",
    "about.overviewText": "Bravo Contracting & Maintenance Company is a leading Saudi national company established in 1991. With over 30 years of experience, we have become a trusted partner for major government entities, private corporations, and institutional clients across the Kingdom.",
    "about.coreValues": "Core Values",
    "about.valuesSubtitle": "The principles that guide everything we do",
    "about.excellence": "Excellence",
    "about.excellenceDesc": "Delivering superior quality in every project",
    "about.integrity": "Integrity",
    "about.integrityDesc": "Honest and transparent business practices",
    "about.innovation": "Innovation",
    "about.innovationDesc": "Embracing new technologies and methods",
    "about.safety": "Safety",
    "about.safetyDesc": "Zero-compromise approach to workplace safety",
    "about.sustainability": "Sustainability",
    "about.sustainabilityDesc": "Environmental responsibility in all operations",
    "about.partnership": "Partnership",
    "about.partnershipDesc": "Building lasting relationships with clients",
    "about.ourHistory": "Our History",
    "about.historySubtitle": "Three decades of growth and achievement",
    "about.leadership": "Leadership Team",
    "about.leadershipSubtitle": "Experienced professionals driving our success",
    "about.certifications": "Certifications & Accreditations",
    "about.certificationsSubtitle": "Internationally recognized standards",
    "about.chairman": "Chairman",
    "about.ceo": "CEO",
    "about.coo": "COO",
    "about.cfo": "CFO",

    // CTA
    "cta.getStarted": "Get Started",
    "cta.readyToStart": "Ready to Discuss Your Project?",
    "cta.description": "Our team is ready to help you find the right solution for your specific needs. Contact us today for a free consultation.",
    "cta.contactUs": "Contact Us",

    // Footer
    "footer.rights": "All rights reserved",
    "footer.description": "Premier integrated facility services across the Kingdom of Saudi Arabia since 1991.",
    "footer.quickLinks": "Quick Links",
    "footer.ourSectors": "Our Sectors",
    "footer.contactInfo": "Contact Info",
    "footer.address": "Riyadh, Kingdom of Saudi Arabia",
    "footer.followUs": "Follow Us",

    // Contact Page
    "contact.title": "Contact Us",
    "contact.subtitle": "Get in touch with our team",
    "contact.getInTouch": "Get In Touch",
    "contact.sendMessage": "Send us a Message",
    "contact.name": "Your Name",
    "contact.email": "Email Address",
    "contact.phone": "Phone Number",
    "contact.subject": "Subject",
    "contact.message": "Your Message",
    "contact.send": "Send Message",
    "contact.officeHours": "Office Hours",
    "contact.sundayThursday": "Sunday - Thursday",
    "contact.fridaySaturday": "Friday - Saturday",
    "contact.closed": "Closed",

    // Projects
    "projects.title": "Our Projects",
    "projects.subtitle": "Showcasing excellence across the Kingdom",
    "projects.featured": "Featured Projects",
    "projects.viewAll": "View All Projects",
    "projects.completed": "Completed",
    "projects.ongoing": "Ongoing",
    "projects.viewDetails": "View Details",

    // Careers
    "careers.title": "Careers",
    "careers.subtitle": "Join our growing team of professionals",
    "careers.joinUs": "Join Our Team",
    "careers.whyWork": "Why Work at Bravo?",
    "careers.openPositions": "Open Positions",
    "careers.apply": "Apply Now",
    "careers.benefits": "Benefits & Perks",

    // Common
    "common.readMore": "Read More",
    "common.viewMore": "View More",
    "common.seeAll": "See All",
    "common.back": "Back",
    "common.next": "Next",
    "common.previous": "Previous",
    "common.loading": "Loading...",
    "common.error": "An error occurred",
  },
  ar: {
    // Navigation
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.sectors": "القطاعات",
    "nav.projects": "المشاريع",
    "nav.gallery": "معرض الصور",
    "nav.careers": "الوظائف",
    "nav.contact": "اتصل بنا",
    "nav.getQuote": "طلب عرض سعر",
    "nav.callNow": "اتصل الآن",
    "language": "English",

    // Hero Section
    "hero.tagline": "نبني التميز منذ عام 1991",
    "hero.title": "شركة برافو للمقاولات",
    "hero.titleHighlight": "والصيانة",
    "hero.subtitle": "خدمات المرافق المتكاملة الرائدة في جميع أنحاء المملكة العربية السعودية. من البناء إلى الأمن، نقدم حلولاً شاملة تتوافق مع رؤية 2030.",
    "hero.exploreServices": "استكشف خدماتنا",
    "hero.contactUs": "اتصل بنا",
    "hero.scrollDown": "اسحب للاستكشاف",

    // Stats
    "stats.years": "سنوات الخبرة",
    "stats.projects": "مشاريع منجزة",
    "stats.clients": "عملاء راضون",
    "stats.employees": "موظفين مهرة",
    "stats.sqm": "متر مربع مُدار",
    "stats.revenue": "ريال (5 سنوات)",

    // Sectors
    "sectors.title": "قطاعاتنا الرئيسية",
    "sectors.subtitle": "حلول شاملة عبر خمسة أقسام متخصصة",
    "sectors.expertise": "خبراتنا",
    "sectors.fiveCore": "خمسة قطاعات رئيسية",
    "sectors.whatWeDo": "ما نقوم به",
    "sectors.comprehensiveSolutions": "حلول شاملة",
    "sectors.eachSector": "كل قطاع مدعوم بفرق متخصصة ومعدات متطورة ومنهجيات مثبتة",
    "sectors.contracting": "قطاع المقاولات",
    "sectors.contractingDesc": "المقاولات العامة والبناء والتشطيب والترميم والبنية التحتية والطرق.",
    "sectors.facilities": "إدارة المرافق",
    "sectors.facilitiesDesc": "نماذج تشغيلية بمعايير عالمية واستراتيجيات إدارة مرافق لأداء مثالي للمباني.",
    "sectors.maintenance": "الصيانة والتشغيل",
    "sectors.maintenanceDesc": "خدمات كهربائية وميكانيكية ومدنية وزراعية وتنسيق حدائق ومكافحة آفات.",
    "sectors.specialized": "المشاريع المتخصصة",
    "sectors.specializedDesc": "مشاريع تقنية عالية: تكييف مركزي ومحطات طاقة وغرف توزيع كهرباء.",
    "sectors.security": "الأمن الخاص",
    "sectors.securityDesc": "قوى عاملة محترفة وأساليب أمنية مبتكرة للحماية الشاملة.",
    "sectors.learnMore": "اعرف المزيد",
    "sectors.requestQuote": "طلب عرض سعر",
    "sectors.overview": "نظرة عامة",
    "sectors.keyClients": "العملاء الرئيسيون",
    "sectors.services": "الخدمات",
    "sectors.performance": "الأداء",

    // Client Types
    "clients.whoWeServe": "من نخدم",
    "clients.diverseClientele": "عملاء متنوعون",
    "clients.trustedBy": "موثوق بها من قبل المؤسسات عبر جميع قطاعات الاقتصاد",
    "clients.government": "حكومي",
    "clients.education": "تعليم",
    "clients.healthcare": "صحة",
    "clients.industrial": "صناعي",
    "clients.aviation": "طيران",
    "clients.residential": "سكني",

    // Process
    "process.howWeWork": "كيف نعمل",
    "process.ourProcess": "منهجيتنا",
    "process.systematicApproach": "نهج منظم يضمن تسليم جودة في كل مشروع",
    "process.consultation": "الاستشارة",
    "process.consultationDesc": "فهم متطلباتك وأهدافك المحددة",
    "process.assessment": "التقييم",
    "process.assessmentDesc": "تقييم الموقع وتحليل الجدوى الفنية",
    "process.proposal": "العرض",
    "process.proposalDesc": "نطاق تفصيلي وجدول زمني وتقدير التكلفة",
    "process.execution": "التنفيذ",
    "process.executionDesc": "تنفيذ احترافي مع مراقبة الجودة",
    "process.handover": "التسليم",
    "process.handoverDesc": "التوثيق والتدريب والدعم المستمر",

    // Why Bravo
    "whyBravo.title": "ميزة برافو",
    "whyBravo.subtitle": "لماذا برافو",
    "whyBravo.description": "عندما تشترك مع برافو، تحصل على أكثر من مقاول. تحصل على فريق ملتزم بنجاحك، مدعوم بخبرة أكثر من 30 عامًا.",
    "whyBravo.emergency": "استجابة طوارئ 24/7",
    "whyBravo.professionals": "أكثر من 3000 متخصص ماهر",
    "whyBravo.safety": "سجل سلامة خالٍ من الحوادث",
    "whyBravo.innovative": "حلول مبتكرة",
    "whyBravo.yearsExp": "سنوات الخبرة",
    "whyBravo.projectsDelivered": "مشاريع منجزة",
    "whyBravo.clientRetention": "نسبة الاحتفاظ بالعملاء",
    "whyBravo.coreSectors": "قطاعات رئيسية",

    // About Page
    "about.title": "عن برافو",
    "about.subtitle": "أكثر من ثلاثة عقود من التميز في المقاولات والصيانة",
    "about.established": "تأسست عام 1991",
    "about.headquarters": "الرياض، المملكة العربية السعودية",
    "about.ourStory": "قصتنا",
    "about.companyOverview": "نبذة عن الشركة",
    "about.overviewText": "شركة برافو للمقاولات والصيانة هي شركة سعودية وطنية رائدة تأسست عام 1991. مع أكثر من 30 عامًا من الخبرة، أصبحنا شريكًا موثوقًا للجهات الحكومية الكبرى والشركات الخاصة والعملاء المؤسسيين في جميع أنحاء المملكة.",
    "about.coreValues": "قيمنا الأساسية",
    "about.valuesSubtitle": "المبادئ التي توجه كل ما نقوم به",
    "about.excellence": "التميز",
    "about.excellenceDesc": "تقديم جودة فائقة في كل مشروع",
    "about.integrity": "النزاهة",
    "about.integrityDesc": "ممارسات تجارية صادقة وشفافة",
    "about.innovation": "الابتكار",
    "about.innovationDesc": "تبني التقنيات والأساليب الجديدة",
    "about.safety": "السلامة",
    "about.safetyDesc": "نهج لا تهاون فيه تجاه سلامة مكان العمل",
    "about.sustainability": "الاستدامة",
    "about.sustainabilityDesc": "المسؤولية البيئية في جميع العمليات",
    "about.partnership": "الشراكة",
    "about.partnershipDesc": "بناء علاقات دائمة مع العملاء",
    "about.ourHistory": "تاريخنا",
    "about.historySubtitle": "ثلاثة عقود من النمو والإنجاز",
    "about.leadership": "فريق القيادة",
    "about.leadershipSubtitle": "محترفون ذوو خبرة يقودون نجاحنا",
    "about.certifications": "الشهادات والاعتمادات",
    "about.certificationsSubtitle": "معايير معترف بها دوليًا",
    "about.chairman": "رئيس مجلس الإدارة",
    "about.ceo": "الرئيس التنفيذي",
    "about.coo": "مدير العمليات",
    "about.cfo": "المدير المالي",

    // CTA
    "cta.getStarted": "ابدأ الآن",
    "cta.readyToStart": "هل أنت مستعد لمناقشة مشروعك؟",
    "cta.description": "فريقنا مستعد لمساعدتك في إيجاد الحل المناسب لاحتياجاتك. اتصل بنا اليوم للحصول على استشارة مجانية.",
    "cta.contactUs": "اتصل بنا",

    // Footer
    "footer.rights": "جميع الحقوق محفوظة",
    "footer.description": "خدمات المرافق المتكاملة الرائدة في المملكة العربية السعودية منذ عام 1991.",
    "footer.quickLinks": "روابط سريعة",
    "footer.ourSectors": "قطاعاتنا",
    "footer.contactInfo": "معلومات الاتصال",
    "footer.address": "الرياض، المملكة العربية السعودية",
    "footer.followUs": "تابعنا",

    // Contact Page
    "contact.title": "اتصل بنا",
    "contact.subtitle": "تواصل مع فريقنا",
    "contact.getInTouch": "تواصل معنا",
    "contact.sendMessage": "أرسل لنا رسالة",
    "contact.name": "الاسم",
    "contact.email": "البريد الإلكتروني",
    "contact.phone": "رقم الهاتف",
    "contact.subject": "الموضوع",
    "contact.message": "رسالتك",
    "contact.send": "إرسال",
    "contact.officeHours": "ساعات العمل",
    "contact.sundayThursday": "الأحد - الخميس",
    "contact.fridaySaturday": "الجمعة - السبت",
    "contact.closed": "مغلق",

    // Projects
    "projects.title": "مشاريعنا",
    "projects.subtitle": "عرض التميز في جميع أنحاء المملكة",
    "projects.featured": "مشاريع مميزة",
    "projects.viewAll": "عرض جميع المشاريع",
    "projects.completed": "مكتمل",
    "projects.ongoing": "جاري",
    "projects.viewDetails": "عرض التفاصيل",

    // Careers
    "careers.title": "الوظائف",
    "careers.subtitle": "انضم إلى فريقنا المتنامي من المحترفين",
    "careers.joinUs": "انضم إلى فريقنا",
    "careers.whyWork": "لماذا تعمل في برافو؟",
    "careers.openPositions": "الوظائف المتاحة",
    "careers.apply": "قدم الآن",
    "careers.benefits": "المزايا والامتيازات",

    // Common
    "common.readMore": "اقرأ المزيد",
    "common.viewMore": "عرض المزيد",
    "common.seeAll": "عرض الكل",
    "common.back": "رجوع",
    "common.next": "التالي",
    "common.previous": "السابق",
    "common.loading": "جاري التحميل...",
    "common.error": "حدث خطأ",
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
