import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useScrollAnimation, useParallax, useMousePosition, useCountUp } from "@/hooks/use-scroll-animation";
import { 
  Eye, Target, Gem, Users, Award, TrendingUp, Building2, 
  MapPin, Phone, Mail, ArrowRight, Shield, CheckCircle,
  Clock, Zap, HeartHandshake, Globe, Briefcase, GraduationCap,
  Factory, Landmark, Wrench, Calendar
} from "lucide-react";
import { Link } from "wouter";
import aboutHeroImage from "@assets/3_1765259068712.jpg";

const milestones = [
  { year: "1991", title: "Company Founded", description: "Bravo Trading & Contracting established in Riyadh" },
  { year: "1995", title: "First Major Contract", description: "Awarded government facility maintenance contract" },
  { year: "2000", title: "ISO Certification", description: "Achieved ISO 9001 quality management certification" },
  { year: "2005", title: "Regional Expansion", description: "Extended operations across Saudi Arabia" },
  { year: "2010", title: "1000+ Employees", description: "Major workforce expansion milestone reached" },
  { year: "2015", title: "Security Division", description: "Launched specialized security services unit" },
  { year: "2018", title: "Ministry Contracts", description: "Awarded multiple government ministry contracts" },
  { year: "2020", title: "Digital Transformation", description: "Implemented smart building technologies" },
  { year: "2023", title: "Vision 2030 Alignment", description: "Strategic realignment with national goals" },
  { year: "2024", title: "3000+ Team", description: "Over 3000 skilled professionals" },
];

const values = [
  { icon: Gem, title: "Integrity", description: "We uphold the highest ethical standards in all our dealings" },
  { icon: Users, title: "Teamwork", description: "Collaboration and unity drive our success" },
  { icon: Award, title: "Excellence", description: "We strive for superior quality in every project" },
  { icon: TrendingUp, title: "Innovation", description: "Embracing new technologies and methods" },
  { icon: HeartHandshake, title: "Client Focus", description: "Our clients' success is our priority" },
  { icon: Shield, title: "Safety", description: "Zero-incident commitment across all operations" },
];

const leadership = [
  { name: "Ahmed Al-Rashid", role: "Chairman & CEO", description: "30+ years in contracting industry" },
  { name: "Mohammed Al-Harbi", role: "Chief Operations Officer", description: "Expert in facility management" },
  { name: "Khalid Al-Saud", role: "Chief Financial Officer", description: "Strategic financial planning" },
  { name: "Fahad Al-Otaibi", role: "Head of Projects", description: "Large-scale project execution" },
];

const locations = [
  { city: "Riyadh", type: "Headquarters", address: "Al-Olaya District" },
  { city: "Jeddah", type: "Regional Office", address: "Al-Rawdah District" },
  { city: "Dammam", type: "Regional Office", address: "Al-Faisaliah District" },
  { city: "Madinah", type: "Branch Office", address: "Al-Haram District" },
];

const stats = [
  { value: 33, suffix: "+", label: "Years of Excellence" },
  { value: 3000, suffix: "+", label: "Team Members" },
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

const certifications = [
  "ISO 9001:2015 Quality Management",
  "ISO 45001:2018 Health & Safety",
  "ISO 14001:2015 Environmental",
  "Saudi Aramco Approved",
  "MOMRA Grade A",
  "GACA Certified",
];

function StatItem({ value, suffix, label, isVisible, index }: { value: number; suffix: string; label: string; isVisible: boolean; index: number }) {
  const count = useCountUp(value, 2000, isVisible);
  return (
    <div className={`text-center stagger-${index + 1}`}>
      <div className="text-4xl md:text-5xl font-bold text-white tabular-nums">
        {count}{suffix}
      </div>
      <div className="text-white/70 mt-2 text-sm font-medium">{label}</div>
    </div>
  );
}

export default function About() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation(0.1);
  const { ref: historyRef, isVisible: historyVisible } = useScrollAnimation(0.2);
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation(0.2);
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation(0.2);
  const { ref: leadershipRef, isVisible: leadershipVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const mouse = useMousePosition();

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${aboutHeroImage})`,
            transform: `scale(1.05) translateY(${offset * 0.3}px)`
          }}
        />
        <div className="absolute inset-0 bg-[hsl(210,60%,8%)]/80" />
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px]"
            style={{ transform: `translate(${mouse.x * 30}px, ${mouse.y * 30}px)` }}
          />
          <div 
            className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/10 blur-[80px]"
            style={{ transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px)` }}
          />
        </div>
        
        <div 
          ref={heroRef as any}
          className={`relative z-10 max-w-7xl mx-auto px-4 lg:px-8 text-center reveal-on-scroll ${heroVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            About Bravo
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Building Excellence Since 1991
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
            A leading Saudi national company operating in maintenance, operation, 
            contracting, and specialized services with over 30 years of proven excellence.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section 
        ref={statsRef as any}
        className={`py-12 bg-primary relative overflow-hidden reveal-on-scroll ${statsVisible ? 'visible' : ''}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatItem 
                key={stat.label} 
                value={stat.value} 
                suffix={stat.suffix} 
                label={stat.label} 
                isVisible={statsVisible}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section ref={parallaxRef as any} className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div 
          className="absolute top-0 right-0 w-1/2 h-full bg-primary/3"
          style={{ transform: `translateX(${offset * 0.1}px)` }}
        />
        <div 
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]"
          style={{ transform: `translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Legacy of Quality & Trust
              </h2>
              <div className="space-y-5 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  Bravo Trading & Contracting Company was established in 1412 AH / 1991 AD, 
                  emerging as a leading Saudi national company operating in maintenance, operation, 
                  cleaning, contracting, and private security services.
                </p>
                <p className="leading-relaxed">
                  Our comprehensive scope of work includes civil, mechanical, electrical work, 
                  landscape development, generators, HVAC systems, sewage station work, water 
                  desalination, fencing, and much more.
                </p>
                <p className="leading-relaxed">
                  With a team of over 3,000 skilled professionals, we have successfully completed 
                  more than 500 projects across the Kingdom, serving government ministries, 
                  educational institutions, healthcare facilities, and major corporations.
                </p>
              </div>
            </div>

            <div className="grid gap-5">
              <Card className="p-6 glass-card hover:shadow-xl transition-all duration-500 group hover:-translate-y-2">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 transition-all duration-500 group-hover:scale-110">
                    <Eye className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Our Vision</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Leadership and innovation in the service sector, delivering qualitative operational 
                      works, and continuously elevating the standards of the industry.
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6 glass-card hover:shadow-xl transition-all duration-500 group hover:-translate-y-2">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0 transition-all duration-500 group-hover:scale-110">
                    <Target className="h-7 w-7 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Our Mission</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Empowering capabilities and talents to work on qualitative operational models, 
                      aligned with Saudi Vision 2030 and national development goals.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-32 bg-muted/20 relative overflow-hidden">
        <div className="absolute top-1/3 -right-48 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div 
            ref={valuesRef as any}
            className={`text-center mb-16 reveal-on-scroll ${valuesVisible ? 'visible' : ''}`}
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our work and define our company culture
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <Card 
                key={value.title}
                className={`p-6 glass-card hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 text-center stagger-${(index % 5) + 1}`}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute bottom-1/4 -left-32 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div 
            ref={historyRef as any}
            className={`text-center mb-16 reveal-on-scroll ${historyVisible ? 'visible' : ''}`}
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              30+ Years of Growth
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From our founding in 1991 to becoming a leader in the industry
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
            
            <div className="space-y-8 md:space-y-0">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year}
                  className={`relative md:flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'} mb-4 md:mb-8`}>
                    <Card className={`p-5 glass-card group hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${index % 2 === 0 ? 'md:ml-auto' : ''} max-w-md stagger-${(index % 5) + 1}`}>
                      <div className={`flex items-center gap-3 mb-2 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center transition-all duration-500 group-hover:scale-110">
                          <Calendar className="h-5 w-5 text-primary" />
                        </div>
                        <span className="text-xl font-bold text-primary">{milestone.year}</span>
                      </div>
                      <h3 className="font-semibold mb-1">{milestone.title}</h3>
                      <p className="text-sm text-muted-foreground">{milestone.description}</p>
                    </Card>
                  </div>
                  
                  <div className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-4 border-background hidden md:block z-10" />
                  
                  <div className="md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 md:py-32 bg-muted/20 relative overflow-hidden">
        <div className="absolute top-1/4 -right-48 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div 
            ref={leadershipRef as any}
            className={`text-center mb-16 reveal-on-scroll ${leadershipVisible ? 'visible' : ''}`}
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              Our Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              Leadership
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experienced professionals guiding our vision and operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader, index) => (
              <Card 
                key={leader.name}
                className={`p-6 glass-card hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 text-center stagger-${index + 1}`}
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5 transition-all duration-500 group-hover:scale-110">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{leader.name}</h3>
                <p className="text-primary text-sm font-medium mb-2">{leader.role}</p>
                <p className="text-sm text-muted-foreground">{leader.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute bottom-1/3 -left-48 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
                Quality Assured
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Certifications & Accreditations
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our commitment to quality is validated through internationally recognized 
                certifications and local industry accreditations.
              </p>
              
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div 
                    key={cert}
                    className={`flex items-center gap-3 p-3 rounded-lg bg-muted/50 stagger-${(index % 5) + 1}`}
                  >
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-sm font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Shield, label: "Safety Commitment", value: "Zero Incidents" },
                { icon: Clock, label: "Response Time", value: "< 2 Hours" },
                { icon: Zap, label: "Uptime", value: "99.9%" },
                { icon: Users, label: "Staff Trained", value: "100%" },
              ].map((item, index) => (
                <Card 
                  key={item.label}
                  className={`p-5 glass-card hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 text-center stagger-${index + 1}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 transition-all duration-500 group-hover:scale-110">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-xl font-bold text-foreground mb-1">{item.value}</div>
                  <div className="text-xs text-muted-foreground">{item.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 md:py-32 bg-muted/20 relative overflow-hidden">
        <div className="absolute top-1/3 -right-48 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
              Our Presence
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              Locations Across the Kingdom
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Strategic offices throughout Saudi Arabia for rapid response
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {locations.map((location, index) => (
              <Card 
                key={location.city}
                className={`p-6 glass-card hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 stagger-${index + 1}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{location.city}</h3>
                <p className="text-primary text-sm font-medium mb-2">{location.type}</p>
                <p className="text-sm text-muted-foreground">{location.address}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Chairman's Message */}
      <section className="py-20 md:py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
        <div 
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl"
          style={{ transform: `translate(${mouse.x * 40}px, ${mouse.y * 40}px)` }}
        />
        
        <div className="relative max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <span className="inline-block text-white/70 font-semibold text-sm uppercase tracking-widest mb-4">
            From Our Chairman
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            A Message of Commitment
          </h2>
          <blockquote className="text-lg md:text-xl text-white/90 leading-relaxed italic mb-8">
            "At Bravo, we are committed to delivering excellence in every project. 
            Our journey of over 30 years reflects our dedication to quality, innovation, 
            and client satisfaction. As we align with Vision 2030, we continue to raise 
            the standards of the contracting and maintenance sector in the Kingdom. 
            Our success is built on the trust of our clients and the dedication of our team."
          </blockquote>
          <div className="pt-6 border-t border-white/20">
            <span className="text-white font-semibold text-lg">Chairman, Bravo Group</span>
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
            Ready to Work Together?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Partner with a company that has 30+ years of proven excellence 
            in contracting and maintenance services.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="group">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/projects">
              <Button size="lg" variant="outline" className="group">
                View Our Projects
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
