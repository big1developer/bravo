import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { 
  Building2, Settings, Wrench, Zap, Shield, ArrowRight, CheckCircle,
  Users, Clock, Award, Target, Briefcase, HardHat, Lightbulb,
  Factory, Home, GraduationCap, Building, Plane, Hospital,
  ChevronDown, Phone
} from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/3_1765259068712.jpg";

const sectors = [
  {
    id: "contracting",
    icon: Building2,
    title: "Contracting Sector",
    shortDesc: "General contracting, construction, finishing, restoration, infrastructure, and roads.",
    fullDesc: "Our Contracting Sector delivers comprehensive construction and infrastructure solutions. From ground-up development to complex restoration projects, we bring technical expertise and precision to every build.",
    services: [
      "General Construction & Building",
      "Infrastructure Development",
      "Road & Highway Construction",
      "Finishing & Interior Works",
      "Restoration & Renovation",
      "Structural Engineering"
    ],
    stats: { projects: "200+", value: "SAR 2B+", team: "800+" },
    clients: ["Ministry of Housing", "NEOM", "Red Sea Global"]
  },
  {
    id: "facilities",
    icon: Settings,
    title: "Facilities Management",
    shortDesc: "Global-standard operational models and FM strategies for optimal building performance.",
    fullDesc: "Our Facilities Management division provides world-class operational models that maximize building performance, reduce costs, and ensure seamless day-to-day operations for complex facilities.",
    services: [
      "Integrated FM Solutions",
      "Building Operations Management",
      "Space & Asset Management",
      "Energy Management",
      "Cleaning & Housekeeping",
      "Help Desk & Support Services"
    ],
    stats: { sqm: "5M+", buildings: "150+", team: "1200+" },
    clients: ["Princess Noura University", "King Saud University", "KAIA Airport"]
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Maintenance & Operation",
    shortDesc: "Electrical, mechanical, civil, agriculture, landscaping, and pest control services.",
    fullDesc: "Our Maintenance & Operation sector ensures your facilities run at peak efficiency through preventive and corrective maintenance programs covering all technical disciplines.",
    services: [
      "Electrical Systems Maintenance",
      "Mechanical & HVAC Services",
      "Civil Works & Repairs",
      "Landscaping & Agriculture",
      "Plumbing & Water Systems",
      "Pest Control Services"
    ],
    stats: { contracts: "100+", uptime: "99.9%", response: "<2hrs" },
    clients: ["Ministry of Interior", "Saudi Aramco", "SABIC"]
  },
  {
    id: "specialized",
    icon: Zap,
    title: "Specialized Projects",
    shortDesc: "High-technical projects: central A/C, power stations, electricity distribution rooms.",
    fullDesc: "Our Specialized Projects division handles technically complex installations requiring expert engineering and precision execution, from power infrastructure to advanced climate control systems.",
    services: [
      "Central A/C Systems",
      "Power Station Installation",
      "Electrical Distribution",
      "Generator Systems",
      "Water Treatment Plants",
      "Industrial Equipment"
    ],
    stats: { mw: "500+", installations: "300+", team: "400+" },
    clients: ["Saudi Electricity Company", "Ma'aden", "SWCC"]
  },
  {
    id: "security",
    icon: Shield,
    title: "Private Security",
    shortDesc: "Professional manpower and innovative security methods for complete protection.",
    fullDesc: "Our Private Security sector provides comprehensive protection services with trained personnel, advanced surveillance systems, and integrated security solutions for high-value assets.",
    services: [
      "Manned Guarding Services",
      "CCTV & Surveillance",
      "Access Control Systems",
      "Event Security",
      "VIP Protection",
      "Security Consulting"
    ],
    stats: { guards: "500+", sites: "80+", cameras: "2000+" },
    clients: ["King Fahd Military City", "Government Facilities", "Corporate Offices"]
  },
];

const clientTypes = [
  { icon: Building, label: "Government", count: "50+" },
  { icon: GraduationCap, label: "Education", count: "30+" },
  { icon: Hospital, label: "Healthcare", count: "25+" },
  { icon: Factory, label: "Industrial", count: "40+" },
  { icon: Plane, label: "Aviation", count: "10+" },
  { icon: Home, label: "Residential", count: "100+" },
];

const processSteps = [
  { step: "01", title: "Consultation", description: "Understanding your specific requirements and objectives" },
  { step: "02", title: "Assessment", description: "Site evaluation and technical feasibility analysis" },
  { step: "03", title: "Proposal", description: "Detailed scope, timeline, and cost estimation" },
  { step: "04", title: "Execution", description: "Professional implementation with quality control" },
  { step: "05", title: "Handover", description: "Documentation, training, and ongoing support" },
];

export default function Sectors() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation(0.1);
  const { ref: sectorsRef, isVisible: sectorsVisible } = useScrollAnimation(0.2);
  const { ref: processRef, isVisible: processVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const mouse = useMousePosition();
  const [expandedSector, setExpandedSector] = useState<string | null>(null);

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
            Our Expertise
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Five Core Sectors
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
            Comprehensive contracting and maintenance solutions across multiple industries, 
            delivering excellence in every project we undertake.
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
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              Comprehensive Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Each sector is backed by dedicated teams, specialized equipment, and proven methodologies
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
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20">
                      <sector.icon className="h-8 w-8 text-primary" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {sector.title}
                      </h3>
                      <p className="text-muted-foreground">{sector.shortDesc}</p>
                    </div>
                    
                    <div className="flex items-center gap-4">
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
                      <div>
                        <h4 className="font-semibold mb-4 flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-primary" />
                          Overview
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                          {sector.fullDesc}
                        </p>
                        
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Award className="h-4 w-4 text-primary" />
                          Key Clients
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {sector.clients.map((client) => (
                            <span key={client} className="px-3 py-1 rounded-full bg-muted text-xs font-medium">
                              {client}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-4 flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          Services
                        </h4>
                        <ul className="space-y-2">
                          {sector.services.map((service) => (
                            <li key={service} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                              <span className="text-muted-foreground">{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-4 flex items-center gap-2">
                          <Target className="h-4 w-4 text-primary" />
                          Performance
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
                            Request Quote
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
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
              Who We Serve
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              Diverse Clientele
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by organizations across all sectors of the economy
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
              How We Work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              Our Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A systematic approach ensuring quality delivery on every project
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {processSteps.map((step, index) => (
              <div 
                key={step.step}
                className={`relative group stagger-${index + 1}`}
              >
                <Card className="p-6 glass-card hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2 h-full">
                  <div className="text-4xl font-bold text-primary/20 mb-4 group-hover:text-primary/40 transition-colors">
                    {step.step}
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </Card>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-px bg-border z-10" />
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-white/70 font-semibold text-sm uppercase tracking-widest mb-4">
                Why Bravo
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                The Bravo Advantage
              </h2>
              <p className="text-lg text-white/80 mb-8">
                When you partner with Bravo, you get more than a contractor. You get a dedicated 
                team committed to your success, backed by 30+ years of experience.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: Clock, text: "24/7 Emergency Response" },
                  { icon: Users, text: "3000+ Skilled Professionals" },
                  { icon: HardHat, text: "Zero-Incident Safety Record" },
                  { icon: Lightbulb, text: "Innovative Solutions" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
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
                { value: "33+", label: "Years Experience" },
                { value: "500+", label: "Projects Delivered" },
                { value: "98%", label: "Client Retention" },
                { value: "5", label: "Core Sectors" },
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
            Get Started
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Discuss Your Project?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our team is ready to help you find the right solution for your specific needs.
            Contact us today for a free consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="group" data-testid="button-contact-sectors">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <a href="tel:920003552">
              <Button size="lg" variant="outline" className="group" data-testid="button-call-sectors">
                <Phone className="mr-2 h-5 w-5" />
                920003552
              </Button>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
