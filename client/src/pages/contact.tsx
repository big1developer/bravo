import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
  const { language } = useLanguage();
  
  return (
    <main className="pt-20">
      <div className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {language === "ar" ? "اتصل بنا" : "Contact Us"}
          </h1>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            {language === "ar" ? "لديك أسئلة أو تحتاج عرض سعر؟ نحن هنا للمساعدة" : "Have questions or need a quote? We're here to help"}
          </p>
        </div>
      </div>
      <ContactSection />
    </main>
  );
}
