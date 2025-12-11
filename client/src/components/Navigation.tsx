import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Moon, Sun, Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import logoImage from "@assets/logo_1765256619359.png";
import logoWhite from "@assets/logo-white_1765256619360.png";

interface NavigationProps {
  isDark?: boolean;
  onToggleTheme?: () => void;
}

export default function Navigation({ isDark = false, onToggleTheme }: NavigationProps) {
  const { language, setLanguage, t, isRTL } = useLanguage();
  
  const navItems = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.sectors"), href: "/sectors" },
    { label: t("nav.projects"), href: "/projects" },
    { label: t("nav.gallery"), href: "/gallery" },
    { label: t("nav.careers"), href: "/careers" },
    { label: t("nav.contact"), href: "/contact" },
  ];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => location === href;
  const isHomePage = location === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-2xl border-b border-border/50 shadow-xl shadow-black/5 py-2"
          : "bg-transparent py-4"
      }`}
      data-testid="navigation-header"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-12 lg:h-14 gap-4">
          <Link href="/" data-testid="link-logo">
            <img
              src={(isScrolled || !isHomePage) ? logoImage : logoWhite}
              alt={language === "ar" ? "برافو للمقاولات" : "Bravo Contracting"}
              className="h-9 lg:h-11 w-auto transition-all duration-500 hover:scale-105"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1 relative" data-testid="nav-desktop">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  onMouseEnter={() => setHoveredNav(item.href)}
                  onMouseLeave={() => setHoveredNav(null)}
                  className={`relative font-medium transition-all duration-300 overflow-hidden ${
                    isActive(item.href)
                      ? "text-primary"
                      : (isScrolled || !isHomePage)
                      ? "text-foreground hover:text-primary"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-testid={`link-nav-${item.label.toLowerCase()}`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {(isActive(item.href) || hoveredNav === item.href) && (
                    <span 
                      className="absolute inset-0 bg-primary/10 rounded-md animate-scale-in"
                      style={{ animationDuration: '0.2s' }}
                    />
                  )}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              className={`relative transition-all duration-500 ${(isScrolled || !isHomePage) ? "hover:bg-primary/10" : "text-white hover:bg-white/10"}`}
              data-testid="button-theme-toggle"
            >
              <div className="relative transition-transform duration-500" style={{ transform: isDark ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </div>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className={`relative transition-all duration-500 ${(isScrolled || !isHomePage) ? "hover:bg-primary/10" : "text-white hover:bg-white/10"}`}
              data-testid="button-language-toggle"
              title={language === "en" ? "العربية" : "English"}
            >
              <Languages className="h-5 w-5" />
            </Button>

            <a href="tel:920003552" className="hidden md:block">
              <Button
                variant={(isScrolled || !isHomePage) ? "default" : "outline"}
                size="sm"
                className={`relative overflow-hidden group transition-all duration-500 ${(!isScrolled && isHomePage) ? "glass border-white/30 text-white hover:bg-white/20" : "hover:shadow-lg hover:shadow-primary/20"}`}
                data-testid="button-call"
              >
                <Phone className={`h-4 w-4 transition-transform group-hover:rotate-12 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                920003552
              </Button>
            </a>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className={`transition-all duration-300 ${(isScrolled || !isHomePage) ? "" : "text-white hover:bg-white/10"}`}
                  data-testid="button-mobile-menu"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side={isRTL ? "left" : "right"} className={`w-80 bg-sidebar/95 backdrop-blur-2xl ${isRTL ? 'border-r-white/10' : 'border-l-white/10'}`}>
                <div className="flex flex-col gap-6 pt-8">
                  <img src={logoWhite} alt={language === "ar" ? "برافو للمقاولات" : "Bravo Contracting"} className={`h-12 max-w-[180px] object-contain ${isRTL ? 'mr-auto' : ''}`} />
                  <nav className="flex flex-col gap-2">
                    {navItems.map((item, index) => (
                      <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                        <Button
                          variant="ghost"
                          className={`w-full text-lg transition-all duration-500 stagger-${index + 1} ${
                            isRTL ? 'justify-end text-right' : 'justify-start'
                          } ${
                            isActive(item.href)
                              ? "bg-white/10 text-white"
                              : "text-sidebar-foreground/70 hover:text-white hover:bg-white/5"
                          }`}
                          data-testid={`link-mobile-${item.label.toLowerCase()}`}
                        >
                          {item.label}
                        </Button>
                      </Link>
                    ))}
                  </nav>
                  <div className="pt-4 border-t border-sidebar-border/30 space-y-3">
                    <Button
                      variant="outline"
                      className={`w-full text-sidebar-foreground/70 hover:text-white border-white/20 ${isRTL ? 'justify-end flex-row-reverse' : 'justify-start'}`}
                      onClick={() => setLanguage(language === "en" ? "ar" : "en")}
                      data-testid="button-mobile-language-toggle"
                    >
                      <Languages className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {language === "en" ? "العربية" : "English"}
                    </Button>
                    <a href="tel:920003552">
                      <Button variant="default" className={`w-full group ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <Phone className={`h-4 w-4 transition-transform group-hover:rotate-12 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                        {language === "ar" ? "اتصل: 920003552" : "Call Now: 920003552"}
                      </Button>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
