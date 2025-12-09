import { useState } from "react";
import { useScrollAnimation, useParallax, useMousePosition } from "@/hooks/use-scroll-animation";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TestimonialsSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.2);
  const { ref: parallaxRef, offset } = useParallax(0.08);
  const mouse = useMousePosition();
  const [currentIndex, setCurrentIndex] = useState(0);
  const { language, isRTL } = useLanguage();

  const testimonials = [
    {
      id: 1,
      quote: language === "ar" 
        ? "برافو تقدم باستمرار جودة استثنائية في جميع مشاريع الصيانة لدينا. احترافيتهم واهتمامهم بالتفاصيل لا مثيل لهما."
        : "Bravo has consistently delivered exceptional quality in all our maintenance projects. Their professionalism and attention to detail are unmatched.",
      author: language === "ar" ? "وزارة الداخلية" : "Ministry of Interior",
      role: language === "ar" ? "القطاع الحكومي" : "Government Sector",
      rating: 5,
    },
    {
      id: 2,
      quote: language === "ar"
        ? "العمل مع برافو في مرافق الاستاد لدينا كان تجربة سلسة. إنهم يفهمون المتطلبات الفريدة للملاعب الرياضية."
        : "Working with Bravo on our stadium facilities has been a seamless experience. They understand the unique demands of sports venues.",
      author: language === "ar" ? "نادي النصر لكرة القدم" : "Al-Nassr Football Club",
      role: language === "ar" ? "القطاع الرياضي" : "Sports Sector",
      rating: 5,
    },
    {
      id: 3,
      quote: language === "ar"
        ? "نهجهم الشامل في إدارة المرافق حسّن بشكل كبير كفاءتنا التشغيلية عبر عدة حرم جامعية."
        : "Their comprehensive approach to facilities management has significantly improved our operational efficiency across multiple campuses.",
      author: language === "ar" ? "جامعة الأميرة نورة" : "Princess Noura University",
      role: language === "ar" ? "قطاع التعليم" : "Education Sector",
      rating: 5,
    },
    {
      id: 4,
      quote: language === "ar"
        ? "خدمات الأمن من برافو وفرت لنا راحة البال. فريقهم مدرب تدريباً عالياً وسريع الاستجابة."
        : "Bravo's security services have provided us with peace of mind. Their team is highly trained and responsive.",
      author: language === "ar" ? "مدينة الملك فهد العسكرية" : "King Fahd Military City",
      role: language === "ar" ? "قطاع الدفاع" : "Defense Sector",
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={parallaxRef as any} className="py-20 md:py-32 bg-muted/20 relative overflow-hidden" data-testid="section-testimonials">
      <div 
        className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"
        style={{ transform: `translate(${mouse.x * 20}px, ${mouse.y * 20}px)` }}
      />
      <div 
        className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]"
        style={{ transform: `translate(${mouse.x * -15}px, ${mouse.y * -15}px)` }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div 
          ref={titleRef as any}
          className={`text-center mb-16 reveal-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4">
            {language === "ar" ? "آراء العملاء" : "Client Feedback"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5">
            {language === "ar" ? "ماذا يقول " : "What Our "}<span className="text-gradient">{language === "ar" ? "عملاؤنا" : "Clients Say"}</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className={`glass-card p-8 md:p-12 rounded-3xl relative group ${isRTL ? 'text-right' : ''}`}>
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative">
              <Quote className={`h-12 w-12 text-primary/30 mb-6 ${isRTL ? 'transform scale-x-[-1]' : ''}`} />
              
              <div className={`flex gap-1 mb-6 ${isRTL ? 'justify-end' : ''}`}>
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl text-foreground leading-relaxed mb-8 font-medium">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              
              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div>
                  <div className="font-semibold text-lg">{testimonials[currentIndex].author}</div>
                  <div className="text-muted-foreground">{testimonials[currentIndex].role}</div>
                </div>
                
                <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevTestimonial}
                    className="glass border-border/30 hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                    data-testid="button-prev-testimonial"
                  >
                    <ChevronLeft className={`h-5 w-5 ${isRTL ? 'rotate-180' : ''}`} />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextTestimonial}
                    className="glass border-border/30 hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                    data-testid="button-next-testimonial"
                  >
                    <ChevronRight className={`h-5 w-5 ${isRTL ? 'rotate-180' : ''}`} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'w-8 bg-primary' : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                data-testid={`dot-testimonial-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
