import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, ArrowUp } from "lucide-react";
import { SiLinkedin, SiX, SiInstagram } from "react-icons/si";
import logoWhite from "@assets/logo-white_1765256619360.png";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { label: "About Us", href: "/about" },
    { label: "Sectors", href: "/sectors" },
    { label: "Projects", href: "/projects" },
    { label: "Gallery", href: "/gallery" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ];

  const sectors = [
    "Contracting",
    "Facilities Management",
    "Maintenance & Operation",
    "Specialized Projects",
    "Private Security",
  ];

  return (
    <footer className="bg-gradient-to-b from-sidebar to-sidebar/95 text-sidebar-foreground relative overflow-hidden" data-testid="footer">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-blue-500/5" />
      <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <img src={logoWhite} alt="Bravo" className="h-12 w-auto mb-6" />
            <p className="text-sidebar-foreground/70 text-sm leading-relaxed mb-6">
              A Saudi company with more than 30 years of leadership in maintenance, operation, contracting, and specialized technical services.
            </p>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-white/10 transition-all duration-300" data-testid="link-linkedin">
                <SiLinkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-white/10 transition-all duration-300" data-testid="link-twitter">
                <SiX className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-white/10 transition-all duration-300" data-testid="link-instagram">
                <SiInstagram className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors duration-300 text-sm cursor-pointer" data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Our Sectors</h4>
            <ul className="space-y-3">
              {sectors.map((sector) => (
                <li key={sector}>
                  <span className="text-sidebar-foreground/60 text-sm">
                    {sector}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <div className="text-sm">
                  <a href="tel:920003552" className="text-sidebar-foreground hover:text-primary transition-colors duration-300">
                    920003552
                  </a>
                  <br />
                  <span className="text-sidebar-foreground/50">4777536 / 2060703</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-sidebar-foreground/60">
                  Riyadh, P.O Box 59611<br />Saudi Arabia 11535
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-sidebar-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-sidebar-foreground/50">
            © {new Date().getFullYear()} Bravo Contracting & Maintenance. All rights reserved.
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-white/10 transition-all duration-300"
            data-testid="button-scroll-top"
          >
            <ArrowUp className="mr-2 h-4 w-4" />
            Back to top
          </Button>
        </div>
      </div>
    </footer>
  );
}
