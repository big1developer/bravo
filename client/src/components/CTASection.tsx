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
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-32 h-32 border border-white/10 rotate-45" />
        <div className="absolute bottom-1/4 right-[15%] w-24 h-24 border border-accent/30 rotate-45" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to Start Your Next Project?
        </h2>
        <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          Partner with Bravo for reliable, innovative, and sustainable contracting solutions.
          Let's build excellence together.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground font-semibold px-8"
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
              className="border-white/30 text-white bg-white/10 backdrop-blur-sm"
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
