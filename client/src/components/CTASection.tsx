import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "wouter";
import { useMousePosition, useParallax } from "@/hooks/use-scroll-animation";
import heroImage from "@assets/generated_images/riyadh_skyline_hero_image.png";

export default function CTASection() {
  const mouse = useMousePosition();
  const { ref: parallaxRef, offset } = useParallax(0.15);

  return (
    <section
      ref={parallaxRef as any}
      className="relative py-24 md:py-36 overflow-hidden"
      data-testid="section-cta"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          transform: `scale(1.1) translate(${mouse.x * -5}px, ${mouse.y * -5}px)`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-blue-700/85" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-1/4 left-[10%] w-64 h-64 rounded-full bg-white/5 blur-3xl animate-morph"
          style={{ transform: `translate(${mouse.x * 40}px, ${mouse.y * 40}px)` }}
        />
        <div 
          className="absolute bottom-1/4 right-[15%] w-80 h-80 rounded-full bg-blue-400/10 blur-[100px] animate-morph"
          style={{ animationDelay: "4s", transform: `translate(${mouse.x * -30}px, ${mouse.y * -30}px)` }}
        />
        
        <div 
          className="absolute top-[30%] left-[15%] w-24 h-24 border border-white/10 rotate-45 animate-float"
          style={{ transform: `rotate(45deg) translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
        />
        <div 
          className="absolute bottom-[30%] right-[20%] w-20 h-20 border border-white/10 rotate-12 animate-float-slow"
          style={{ transform: `rotate(12deg) translate(${mouse.x * -15}px, ${mouse.y * -15}px)` }}
        />
        <div className="absolute top-[50%] left-[30%] w-2 h-2 rounded-full bg-white/30 animate-pulse" />
        <div className="absolute top-[40%] right-[35%] w-1.5 h-1.5 rounded-full bg-white/20 animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight animate-slide-up">
          Ready to Start Your <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-cyan-200">
            Next Project?
          </span>
        </h2>
        <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: "0.2s" }}>
          Partner with Bravo for reliable, innovative, and sustainable contracting solutions.
          Let's build excellence together.
        </p>
        <div className="flex flex-wrap justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <Link href="/contact">
            <Button
              size="lg"
              className="relative group bg-white text-primary font-semibold px-8 overflow-hidden hover:shadow-2xl hover:shadow-white/30 transition-all duration-500"
              data-testid="button-cta-contact"
            >
              <span className="relative z-10 flex items-center">
                Get a Quote
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-cyan-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Button>
          </Link>
          <a href="tel:920003552">
            <Button
              size="lg"
              variant="outline"
              className="glass border-white/20 text-white hover:bg-white/20 hover:border-white/40 transition-all duration-500 group"
              data-testid="button-cta-call"
            >
              <Phone className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
              920003552
            </Button>
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
