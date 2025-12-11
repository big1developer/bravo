import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Building2, Settings, Wrench, Zap, Shield, ArrowRight, CheckCircle,
  Users, Clock, Award, Target, Briefcase, HardHat, Lightbulb,
  Factory, Home, GraduationCap, Building, Plane, Hospital,
  ChevronDown, Phone
} from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/3_1765259068712.jpg";

export default function Sectors() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation(0.1);
  const { ref: sectorsRef, isVisible: sectorsVisible } = useScrollAnimation(0.2);
  const { ref: processRef, isVisible: processVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const mouse = useMousePosition();
  const [expandedSector, setExpandedSector] = useState<string | null>(null);
  const { t, isRTL } = useLanguage();

  const sectors = [
    {
      id: "contracting",
      icon: Building2,
      title: t("sectors.contracting"),
      shortDesc: t("sectors.contractingDesc"),
      fullDesc: "Our Contracting Sector delivers comprehensive construction and infrastructure solutions. From ground-up development to complex restoration projects, we bring technical expertise and precision to every build.",
      fullDescAr: "يقدم قطاع المقاولات لدينا حلول بناء وبنية تحتية شاملة. من التطوير الأساسي إلى مشاريع الترميم المعقدة، نقدم الخبرة الفنية والدقة في كل مشروع.",
      services: [
        "General Construction & Building",
        "Infrastructure Development",
        "Road & Highway Construction",
        "Finishing & Interior Works",
        "Restoration & Renovation",
        "Structural Engineering"
      ],
      servicesAr: [
        "البناء والإنشاءات العامة",
        "تطوير البنية التحتية",
        "بناء الطرق والطرق السريعة",
        "أعمال التشطيب والديكور",
        "الترميم والتجديد",
        "الهندسة الإنشائية"
      ],
      stats: { projects: "200+", value: "SAR 2B+", team: "800+" },
      clients: ["Ministry of Housing", "NEOM", "Red Sea Global"],
      clientsAr: ["وزارة الإسكان", "نيوم", "البحر الأحمر العالمية"]
    },
    {
      id: "facilities",
      icon: Settings,
      title: t("sectors.facilities"),
      shortDesc: t("sectors.facilitiesDesc"),
      fullDesc: "Our Facilities Management division provides world-class operational models that maximize building performance, reduce costs, and ensure seamless day-to-day operations for complex facilities.",
      fullDescAr: "يوفر قسم إدارة المرافق لدينا نماذج تشغيلية عالمية المستوى تعزز أداء المباني وتخفض التكاليف وتضمن عمليات يومية سلسة للمرافق المعقدة.",
      services: [
        "Integrated FM Solutions",
        "Building Operations Management",
        "Space & Asset Management",
        "Energy Management",
        "Cleaning & Housekeeping",
        "Help Desk & Support Services"
      ],
      servicesAr: [
        "حلول إدارة المرافق المتكاملة",
        "إدارة عمليات المباني",
        "إدارة المساحات والأصول",
        "إدارة الطاقة",
        "التنظيف والتدبير المنزلي",
        "خدمات الدعم ومكتب المساعدة"
      ],
      stats: { sqm: "5M+", buildings: "150+", team: "1200+" },
      clients: ["Princess Noura University", "King Saud University", "KAIA Airport"],
      clientsAr: ["جامعة الأميرة نورة", "جامعة الملك سعود", "مطار الملك عبدالعزيز"]
    },
    {
      id: "maintenance",
      icon: Wrench,
      title: t("sectors.maintenance"),
      shortDesc: t("sectors.maintenanceDesc"),
      fullDesc: "Our Maintenance & Operation sector ensures your facilities run at peak efficiency through preventive and corrective maintenance programs covering all technical disciplines.",
      fullDescAr: "يضمن قطاع الصيانة والتشغيل لدينا تشغيل مرافقك بأعلى كفاءة من خلال برامج الصيانة الوقائية والتصحيحية التي تغطي جميع التخصصات الفنية.",
      services: [
        "Electrical Systems Maintenance",
        "Mechanical & HVAC Services",
        "Civil Works & Repairs",
        "Landscaping & Agriculture",
        "Plumbing & Water Systems",
        "Pest Control Services"
      ],
      servicesAr: [
        "صيانة الأنظمة الكهربائية",
        "الخدمات الميكانيكية والتكييف",
        "الأعمال المدنية والإصلاحات",
        "تنسيق الحدائق والزراعة",
        "أنظمة السباكة والمياه",
        "خدمات مكافحة الآفات"
      ],
      stats: { contracts: "100+", uptime: "99.9%", response: "<2hrs" },
      clients: ["Ministry of Interior", "Saudi Aramco", "SABIC"],
      clientsAr: ["وزارة الداخلية", "أرامكو السعودية", "سابك"]
    },
    {
      id: "specialized",
      icon: Zap,
      title: t("sectors.specialized"),
      shortDesc: t("sectors.specializedDesc"),
      fullDesc: "Our Specialized Projects division handles technically complex installations requiring expert engineering and precision execution, from power infrastructure to advanced climate control systems.",
      fullDescAr: "يتولى قسم المشاريع المتخصصة لدينا التركيبات المعقدة تقنياً التي تتطلب هندسة متخصصة وتنفيذاً دقيقاً، من البنية التحتية للطاقة إلى أنظمة التحكم المناخي المتقدمة.",
      services: [
        "Central A/C Systems",
        "Power Station Installation",
        "Electrical Distribution",
        "Generator Systems",
        "Water Treatment Plants",
        "Industrial Equipment"
      ],
      servicesAr: [
        "أنظمة التكييف المركزي",
        "تركيب محطات الطاقة",
        "التوزيع الكهربائي",
        "أنظمة المولدات",
        "محطات معالجة المياه",
        "المعدات الصناعية"
      ],
      stats: { mw: "500+", installations: "300+", team: "400+" },
      clients: ["Saudi Electricity Company", "Ma'aden", "SWCC"],
      clientsAr: ["الشركة السعودية للكهرباء", "معادن", "المؤسسة العامة لتحلية المياه"]
    },
    {
      id: "security",
      icon: Shield,
      title: t("sectors.security"),
      shortDesc: t("sectors.securityDesc"),
      fullDesc: "Our Private Security sector provides comprehensive protection services with trained personnel, advanced surveillance systems, and integrated security solutions for high-value assets.",
      fullDescAr: "يوفر قطاع الأمن الخاص لدينا خدمات حماية شاملة مع موظفين مدربين وأنظمة مراقبة متقدمة وحلول أمنية متكاملة للأصول عالية القيمة.",
      services: [
        "Manned Guarding Services",
        "CCTV & Surveillance",
        "Access Control Systems",
        "Event Security",
        "VIP Protection",
        "Security Consulting"
      ],
      servicesAr: [
        "خدمات الحراسة المأهولة",
        "كاميرات المراقبة والرصد",
        "أنظمة التحكم في الوصول",
        "أمن الفعاليات",
        "حماية كبار الشخصيات",
        "الاستشارات الأمنية"
      ],
      stats: { guards: "500+", sites: "80+", cameras: "2000+" },
      clients: ["King Fahd Military City", "Government Facilities", "Corporate Offices"],
      clientsAr: ["مدينة الملك فهد العسكرية", "المرافق الحكومية", "المكاتب التجارية"]
    },
  ];

  const clientTypes = [
    { icon: Building, label: t("clients.government"), count: "50+" },
    { icon: GraduationCap, label: t("clients.education"), count: "30+" },
    { icon: Hospital, label: t("clients.healthcare"), count: "25+" },
    { icon: Factory, label: t("clients.industrial"), count: "40+" },
    { icon: Plane, label: t("clients.aviation"), count: "10+" },
    { icon: Home, label: t("clients.residential"), count: "100+" },
  ];

  const processSteps = [
    { step: "01", title: t("process.consultation"), description: t("process.consultationDesc") },
    { step: "02", title: t("process.assessment"), description: t("process.assessmentDesc") },
    { step: "03", title: t("process.proposal"), description: t("process.proposalDesc") },
    { step: "04", title: t("process.execution"), description: t("process.executionDesc") },
    { step: "05", title: t("process.handover"), description: t("process.handoverDesc") },
  ];

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${heroImage})`,
            transform: `scale(1.05) translateY(${offset * 0.3}px)`
          }}
        />
        <div className="absolute inset-0 bg-[hsl(210,60%,8%)]/80" />
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px]"
            style={{ transform: `translate(${mouse.x * 30}px, ${mouse.y * 30}px)` }}
          />
        </div>
        
        <div 
          ref={heroRef as any}
          className={`relative z-10 max-w-7xl mx-auto px-4 lg:px-8 text-center reveal-on-scroll ${heroVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            {t("sectors.expertise")}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            {t("sectors.fiveCore")}
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
            {t("sectors.subtitle")}
          </p>
        </div>
      </section>

      {/* Sector Overview Stats */}
      <section className="py-12 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {sectors.map((sector, index) => (
              <div 
                key={sector.id}
                className={`text-center cursor-pointer transition-all duration-500 hover:scale-105 stagger-${index + 1}`}
                onClick={() => {
                  const element = document.getElementById(sector.id);
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                data-testid={`button-nav-sector-${sector.id}`}
              >
                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-3 transition-all duration-500 hover:bg-white/20">
                  <sector.icon className="h-7 w-7 text-white" />
                </div>
                <div className="text-white/90 text-sm font-medium">{sector.title.split(' ')[0]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Sectors */}
      <section ref={parallaxRef as any} className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div 
          className="absolute top-1/4 -right-48 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"
          style={{ transform: `translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
        />
        <div 
          className="absolute bottom-1/4 -left-48 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]"
          style={{ transform: `translate(${mouse.x * -15}px, ${mouse.y * -15}px)` }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div 
            ref={sectorsRef as any}
            className={`text-center mb-16 reveal-on-scroll ${sectorsVisible ? 'visible' : ''}`}
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              {t("sectors.whatWeDo")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              {t("sectors.comprehensiveSolutions")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("sectors.eachSector")}
            </p>
          </div>

          <div className="space-y-8">
            {sectors.map((sector, index) => (
              <Card 
                key={sector.id}
                id={sector.id}
                className={`overflow-hidden glass-card transition-all duration-700 stagger-${(index % 5) + 1}`}
              >
                <div 
                  className="p-6 md:p-8 cursor-pointer group"
                  onClick={() => setExpandedSector(expandedSector === sector.id ? null : sector.id)}
                  data-testid={`button-expand-sector-${sector.id}`}
                >
                  <div className={`flex flex-col md:flex-row md:items-center gap-6 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20">
                      <sector.icon className="h-8 w-8 text-primary" />
                    </div>
                    
                    <div className={`flex-1 ${isRTL ? 'text-right' : ''}`}>
                      <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {sector.title}
                      </h3>
                      <p className="text-muted-foreground">{sector.shortDesc}</p>
                    </div>
                    
                    <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className="hidden lg:flex gap-6">
                        {Object.entries(sector.stats).slice(0, 2).map(([key, value]) => (
                          <div key={key} className="text-center">
                            <div className="text-xl font-bold text-primary">{value}</div>
                            <div className="text-xs text-muted-foreground capitalize">{key}</div>
                          </div>
                        ))}
                      </div>
                      <Button variant="ghost" size="icon" className="shrink-0" data-testid={`button-toggle-sector-${sector.id}`}>
                        <ChevronDown className={`h-5 w-5 transition-transform duration-500 ${expandedSector === sector.id ? 'rotate-180' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </div>
                
                {expandedSector === sector.id && (
                  <div className="px-6 md:px-8 pb-8 border-t border-border/30 pt-6 animate-slide-up">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                      <div className={isRTL ? 'text-right' : ''}>
                        <h4 className={`font-semibold mb-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Briefcase className="h-4 w-4 text-primary" />
                          {t("sectors.overview")}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                          {isRTL ? sector.fullDescAr : sector.fullDesc}
                        </p>
                        
                        <h4 className={`font-semibold mb-3 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Award className="h-4 w-4 text-primary" />
                          {t("sectors.keyClients")}
                        </h4>
                        <div className={`flex flex-wrap gap-2 ${isRTL ? 'justify-end' : ''}`}>
                          {(isRTL ? sector.clientsAr : sector.clients).map((client) => (
                            <span key={client} className="px-3 py-1 rounded-full bg-muted text-xs font-medium">
                              {client}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className={isRTL ? 'text-right' : ''}>
                        <h4 className={`font-semibold mb-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <CheckCircle className="h-4 w-4 text-primary" />
                          {t("sectors.services")}
                        </h4>
                        <ul className="space-y-2">
                          {(isRTL ? sector.servicesAr : sector.services).map((service) => (
                            <li key={service} className={`flex items-start gap-2 text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
                              <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                              <span className="text-muted-foreground">{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className={isRTL ? 'text-right' : ''}>
                        <h4 className={`font-semibold mb-4 flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Target className="h-4 w-4 text-primary" />
                          {t("sectors.performance")}
                        </h4>
                        <div className="grid grid-cols-3 gap-4">
                          {Object.entries(sector.stats).map(([key, value]) => (
                            <div key={key} className="text-center p-3 rounded-xl bg-muted/50">
                              <div className="text-lg font-bold text-primary">{value}</div>
                              <div className="text-xs text-muted-foreground capitalize">{key}</div>
                            </div>
                          ))}
                        </div>
                        
                        <Link href="/contact">
                          <Button className="w-full mt-6 group" data-testid={`button-quote-${sector.id}`}>
                            {t("sectors.requestQuote")}
                            <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Types */}
      <section className="py-20 md:py-32 bg-muted/20 relative overflow-hidden">
        <div className="absolute top-1/3 -left-48 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              {t("clients.whoWeServe")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              {t("clients.diverseClientele")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("clients.trustedBy")}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {clientTypes.map((client, index) => (
              <Card 
                key={client.label}
                className={`p-6 glass-card hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 text-center stagger-${index + 1}`}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 transition-all duration-500 group-hover:scale-110">
                  <client.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{client.count}</div>
                <div className="text-sm text-muted-foreground">{client.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute bottom-1/4 -right-48 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div 
            ref={processRef as any}
            className={`text-center mb-16 reveal-on-scroll ${processVisible ? 'visible' : ''}`}
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              {t("process.howWeWork")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              {t("process.ourProcess")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("process.systematicApproach")}
            </p>
          </div>

          <div className={`grid md:grid-cols-5 gap-4 ${isRTL ? 'direction-rtl' : ''}`}>
            {processSteps.map((step, index) => (
              <div 
                key={step.step}
                className={`relative group stagger-${index + 1}`}
              >
                <Card className={`p-6 glass-card hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2 h-full ${isRTL ? 'text-right' : ''}`}>
                  <div className="text-4xl font-bold text-primary/20 mb-4 group-hover:text-primary/40 transition-colors">
                    {step.step}
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </Card>
                
                {index < processSteps.length - 1 && (
                  <div className={`hidden md:block absolute top-1/2 ${isRTL ? '-left-2' : '-right-2'} w-4 h-px bg-border z-10`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
        <div 
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl"
          style={{ transform: `translate(${mouse.x * 40}px, ${mouse.y * 40}px)` }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className={`grid lg:grid-cols-2 gap-12 items-center ${isRTL ? 'direction-rtl' : ''}`}>
            <div className={isRTL ? 'text-right' : ''}>
              <span className="inline-block text-white/70 font-semibold text-sm uppercase tracking-widest mb-4">
                {t("whyBravo.subtitle")}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                {t("whyBravo.title")}
              </h2>
              <p className="text-lg text-white/80 mb-8">
                {t("whyBravo.description")}
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: Clock, text: t("whyBravo.emergency") },
                  { icon: Users, text: t("whyBravo.professionals") },
                  { icon: HardHat, text: t("whyBravo.safety") },
                  { icon: Lightbulb, text: t("whyBravo.innovative") },
                ].map((item) => (
                  <div key={item.text} className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-white/90 font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "33+", label: t("whyBravo.yearsExp") },
                { value: "500+", label: t("whyBravo.projectsDelivered") },
                { value: "100%", label: t("whyBravo.clientRetention") },
                { value: "5", label: t("whyBravo.coreSectors") },
              ].map((stat, index) => (
                <Card 
                  key={stat.label}
                  className={`p-6 bg-white/5 backdrop-blur-xl border-white/10 text-center hover:bg-white/10 transition-all duration-500 stagger-${index + 1}`}
                >
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div 
            className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px]"
            style={{ transform: `translate(${mouse.x * 25}px, ${mouse.y * 25}px)` }}
          />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            {t("cta.getStarted")}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            {t("cta.readyToStart")}
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t("cta.description")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="group" data-testid="button-contact-sectors">
                {t("cta.contactUs")}
                <ArrowRight className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </Button>
            </Link>
            <a href="tel:920003552">
              <Button size="lg" variant="outline" className="group" data-testid="button-call-sectors">
                <Phone className={`h-5 w-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                920003552
              </Button>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
