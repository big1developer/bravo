import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/riyadh_skyline_hero_image.png";

export default function CTASection() {
  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden"
      data-testid="section-cta"
    >
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-blue-700/85" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-48 h-48 rounded-full bg-white/5 blur-2xl animate-pulse" />
        <div className="absolute bottom-1/4 right-[15%] w-64 h-64 rounded-full bg-blue-400/10 blur-3xl animate-[pulse_4s_ease-in-out_infinite]" />
        <div className="absolute top-1/3 left-[15%] w-24 h-24 border border-white/10 rotate-45 animate-float" />
        <div className="absolute bottom-1/3 right-[20%] w-16 h-16 border border-white/10 rotate-12 animate-[float_7s_ease-in-out_infinite]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to Start Your Next Project?
        </h2>
        <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
          Partner with Bravo for reliable, innovative, and sustainable contracting solutions.
          Let's build excellence together.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-white text-primary font-semibold px-8 hover:bg-white/90 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-white/20"
              data-testid="button-cta-contact"
            >
              Get a Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <a href="tel:920003552">
            <Button
              size="lg"
              variant="outline"
              className="glass border-white/20 text-white hover:bg-white/20 transition-all duration-300"
              data-testid="button-cta-call"
            >
              <Phone className="mr-2 h-5 w-5" />
              920003552
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
