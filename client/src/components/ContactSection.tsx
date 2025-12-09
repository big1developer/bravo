import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Phone, MapPin, Clock, Send, Building } from "lucide-react";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // todo: implement actual form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll respond shortly.",
    });
    
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  const contactInfo = [
    { icon: Phone, label: "Telephone", value: "4777536 / 2060703", href: "tel:4777536" },
    { icon: Phone, label: "Unified Number", value: "920003552", href: "tel:920003552" },
    { icon: MapPin, label: "Address", value: "Riyadh, P.O Box 59611, 11535" },
    { icon: Clock, label: "Working Hours", value: "Sun - Thu: 8AM - 5PM" },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/30 relative overflow-hidden" data-testid="section-contact">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5" />
      <div className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions or need a quote? We're here to help
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 bg-gradient-to-br from-primary via-primary to-blue-600 text-primary-foreground overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
              <div className="relative">
                <Building className="h-10 w-10 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Bravo Contracting</h3>
                <p className="opacity-80 text-sm">
                  A Saudi company with more than 30 years of leadership in maintenance, operation, and contracting services.
                </p>
              </div>
            </Card>

            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <Card 
                  key={item.label} 
                  className="p-4 flex items-start gap-4 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-500 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="block font-medium text-foreground hover:text-primary transition-colors duration-300"
                        data-testid={`link-contact-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-medium text-foreground">{item.value}</p>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="lg:col-span-3 p-6 md:p-8 bg-card/50 backdrop-blur-sm border-border/50">
            <h3 className="text-xl font-semibold mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Full Name</Label>
                  <Input
                    id="contact-name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all duration-300"
                    data-testid="input-contact-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all duration-300"
                    data-testid="input-contact-email"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contact-phone">Phone</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="+966 5XX XXX XXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all duration-300"
                    data-testid="input-contact-phone"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all duration-300"
                    data-testid="input-contact-subject"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  required
                  className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all duration-300"
                  data-testid="input-contact-message"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20"
                disabled={isSubmitting}
                data-testid="button-send-message"
              >
                {isSubmitting ? (
                  <>Sending...</>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
