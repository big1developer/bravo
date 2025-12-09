import ContactSection from "@/components/ContactSection";

export default function Contact() {
  return (
    <main className="pt-20">
      <div className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            Have questions or need a quote? We're here to help
          </p>
        </div>
      </div>
      <ContactSection />
    </main>
  );
}
