import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Phone, Moon, Sun } from "lucide-react";
import logoImage from "@assets/logo_1765256619359.png";
import logoWhite from "@assets/logo-white_1765256619360.png";

interface NavigationProps {
  isDark?: boolean;
  onToggleTheme?: () => void;
}

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Sectors", href: "/sectors" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation({ isDark = false, onToggleTheme }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => location === href;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
      data-testid="navigation-header"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
          <Link href="/" data-testid="link-logo">
            <img
              src={isScrolled ? logoImage : logoWhite}
              alt="Bravo Contracting"
              className="h-10 lg:h-12 w-auto transition-opacity duration-300"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" data-testid="nav-desktop">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-accent"
                      : isScrolled
                      ? "text-foreground"
                      : "text-white/90 hover:text-white"
                  }`}
                  data-testid={`link-nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              className={isScrolled ? "" : "text-white"}
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            <a href="tel:920003552" className="hidden md:block">
              <Button
                variant={isScrolled ? "default" : "outline"}
                size="sm"
                className={!isScrolled ? "border-white/30 text-white bg-white/10 backdrop-blur-sm" : ""}
                data-testid="button-call"
              >
                <Phone className="h-4 w-4 mr-2" />
                920003552
              </Button>
            </a>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className={isScrolled ? "" : "text-white"}
                  data-testid="button-mobile-menu"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-sidebar">
                <div className="flex flex-col gap-6 pt-8">
                  <img src={logoWhite} alt="Bravo" className="h-10 w-auto" />
                  <nav className="flex flex-col gap-2">
                    {navItems.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                        <Button
                          variant="ghost"
                          className={`w-full justify-start text-lg ${
                            isActive(item.href)
                              ? "bg-sidebar-accent text-sidebar-accent-foreground"
                              : "text-sidebar-foreground"
                          }`}
                          data-testid={`link-mobile-${item.label.toLowerCase()}`}
                        >
                          {item.label}
                        </Button>
                      </Link>
                    ))}
                  </nav>
                  <div className="pt-4 border-t border-sidebar-border">
                    <a href="tel:920003552">
                      <Button variant="default" className="w-full bg-accent text-accent-foreground">
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now: 920003552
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
