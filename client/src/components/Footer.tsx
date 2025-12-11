import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, ArrowUp, ExternalLink } from "lucide-react";
import { SiLinkedin, SiX, SiInstagram } from "react-icons/si";
import logoWhite from "@assets/logo-white_1765256619360.png";
import { useMousePosition } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const mouse = useMousePosition();
  const { t, isRTL, language } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.sectors"), href: "/sectors" },
    { label: t("nav.projects"), href: "/projects" },
    { label: t("nav.gallery"), href: "/gallery" },
    { label: t("nav.careers"), href: "/careers" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  const sectors = [
    t("sectors.contracting"),
    t("sectors.facilities"),
    t("sectors.maintenance"),
    t("sectors.specialized"),
    t("sectors.security"),
  ];

  return (
    <footer className="bg-gradient-to-b from-sidebar to-sidebar/95 text-sidebar-foreground relative overflow-hidden" data-testid="footer">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-blue-500/5" />
      <div 
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[150px]"
        style={{ transform: `translate(${mouse.x * 30}px, ${mouse.y * 30}px)` }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[120px]"
        style={{ transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-10 md:py-16 lg:py-20">
        <div className={`grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-12 ${isRTL ? 'text-right' : ''}`}>
          <div className="col-span-2 lg:col-span-1">
            <img src={logoWhite} alt={language === "ar" ? "برافو للمقاولات" : "Bravo Contracting"} className="h-10 md:h-12 w-auto mb-4 md:mb-6 transition-transform hover:scale-105" />
            <p className="text-sidebar-foreground/60 text-sm leading-relaxed mb-6">
              {t("footer.description")}
            </p>
            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
              {[
                { icon: SiLinkedin, id: "linkedin" },
                { icon: SiX, id: "twitter" },
                { icon: SiInstagram, id: "instagram" },
              ].map((social) => (
                <Button 
                  key={social.id}
                  variant="ghost" 
                  size="icon" 
                  className="text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-white/10 transition-all duration-300 hover:scale-110" 
                  data-testid={`link-${social.id}`}
                >
                  <social.icon className="h-5 w-5" />
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-base md:text-lg mb-3 md:mb-5">{t("footer.quickLinks")}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={link.href} className={`stagger-${index + 1}`}>
                  <Link href={link.href}>
                    <span className={`group flex items-center text-sidebar-foreground/50 hover:text-sidebar-foreground transition-all duration-300 text-sm cursor-pointer ${isRTL ? 'flex-row-reverse' : ''}`} data-testid={`link-footer-${link.href.slice(1)}`}>
                      <ExternalLink className={`h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-base md:text-lg mb-3 md:mb-5">{t("footer.ourSectors")}</h4>
            <ul className="space-y-3">
              {sectors.map((sector, index) => (
                <li key={sector} className={`stagger-${index + 1}`}>
                  <span className="text-sidebar-foreground/50 text-sm">
                    {sector}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-semibold text-base md:text-lg mb-3 md:mb-5">{t("footer.contactInfo")}</h4>
            <ul className="space-y-4">
              <li className={`flex items-start gap-3 group ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary/10 group-hover:scale-110">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div className="text-sm">
                  <a href="tel:920003552" className="text-sidebar-foreground hover:text-primary transition-colors duration-300 font-medium">
                    920003552
                  </a>
                  <br />
                  <span className="text-sidebar-foreground/40">4777536 / 2060703</span>
                </div>
              </li>
              <li className={`flex items-start gap-3 group ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary/10 group-hover:scale-110">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm text-sidebar-foreground/50">
                  {t("footer.address")}<br />{language === "ar" ? "ص.ب 59611, 11535" : "P.O Box 59611, 11535"}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 md:mt-16 pt-6 md:pt-8 border-t border-sidebar-border/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-sidebar-foreground/40">
            © {new Date().getFullYear()} {language === "ar" ? "شركة برافو للمقاولات والصيانة" : "Bravo Contracting & Maintenance"}. {t("footer.rights")}.
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="group text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-white/10 transition-all duration-300"
            data-testid="button-scroll-top"
          >
            <ArrowUp className={`h-4 w-4 transition-transform group-hover:-translate-y-1 ${isRTL ? 'ml-2' : 'mr-2'}`} />
            {t("common.back")}
          </Button>
        </div>
      </div>
    </footer>
  );
}
