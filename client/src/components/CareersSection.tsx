import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Briefcase, Upload, CheckCircle, Users, Award, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CareersSection() {
  const { toast } = useToast();
  const { language, isRTL } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    message: "",
  });
  const [fileName, setFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone,
          position: formData.position,
          message: formData.message || undefined,
        }),
      });
      
      if (!response.ok) throw new Error("Failed to submit");
      
      toast({
        title: language === "ar" ? "تم تقديم الطلب!" : "Application Submitted!",
        description: language === "ar" ? "شكراً لاهتمامك. سيراجع فريق الموارد البشرية طلبك." : "Thank you for your interest. Our HR team will review your application.",
      });
      
      setFormData({ name: "", email: "", phone: "", position: "", message: "" });
      setFileName("");
    } catch (error) {
      toast({
        title: language === "ar" ? "خطأ" : "Error",
        description: language === "ar" ? "فشل إرسال الطلب. حاول مرة أخرى." : "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    }
    
    setIsSubmitting(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const positions = language === "ar" ? [
    "مهندس مدني",
    "مهندس ميكانيكي",
    "مهندس كهربائي",
    "مدير مشروع",
    "مشرف موقع",
    "فني تكييف",
    "ضابط أمن",
    "موظف إداري",
    "أخرى",
  ] : [
    "Civil Engineer",
    "Mechanical Engineer",
    "Electrical Engineer",
    "Project Manager",
    "Site Supervisor",
    "HVAC Technician",
    "Security Officer",
    "Administrative Staff",
    "Other",
  ];

  const benefits = [
    { icon: Users, title: language === "ar" ? "فريق رائع" : "Great Team", description: language === "ar" ? "اعمل مع أكثر من 3000 متخصص" : "Work with 3000+ professionals" },
    { icon: TrendingUp, title: language === "ar" ? "النمو" : "Growth", description: language === "ar" ? "فرص التقدم الوظيفي" : "Career advancement opportunities" },
    { icon: Award, title: language === "ar" ? "التقدير" : "Recognition", description: language === "ar" ? "مكافآت بناءً على الأداء" : "Performance-based rewards" },
  ];

  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden" data-testid="section-careers">
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary/5 to-transparent" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            {language === "ar" ? "انضم لفريقنا" : "Join Our Team"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {language === "ar" ? "ابنِ مستقبلك مع برافو" : "Build Your Career With Bravo"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "ar" ? "انضم لفريق من المحترفين الملتزمين بالتميز والابتكار" : "Join a team of professionals dedicated to excellence and innovation"}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <Card 
              key={benefit.title} 
              className="p-6 text-center bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 group hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center mx-auto mb-4 transition-all duration-500 group-hover:scale-110">
                <benefit.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground">{benefit.description}</p>
            </Card>
          ))}
        </div>

        <Card className={`max-w-2xl mx-auto p-6 md:p-8 bg-card/50 backdrop-blur-sm border-border/50 ${isRTL ? 'text-right' : ''}`}>
          <div className={`flex items-center gap-3 mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">{language === "ar" ? "تقدم الآن" : "Apply Now"}</h3>
              <p className="text-sm text-muted-foreground">{language === "ar" ? "قدم طلبك" : "Submit your application"}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">{language === "ar" ? "الاسم الكامل" : "Full Name"}</Label>
                <Input
                  id="name"
                  placeholder={language === "ar" ? "أدخل اسمك" : "Enter your name"}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all duration-300"
                  data-testid="input-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{language === "ar" ? "البريد الإلكتروني" : "Email Address"}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={language === "ar" ? "بريدك@email.com" : "your@email.com"}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all duration-300"
                  data-testid="input-email"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">{language === "ar" ? "رقم الهاتف" : "Phone Number"}</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+966 5XX XXX XXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all duration-300"
                  data-testid="input-phone"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">{language === "ar" ? "الوظيفة" : "Position"}</Label>
                <Select
                  value={formData.position}
                  onValueChange={(value) => setFormData({ ...formData, position: value })}
                >
                  <SelectTrigger className="bg-background/50 backdrop-blur-sm border-border/50" data-testid="select-position">
                    <SelectValue placeholder={language === "ar" ? "اختر الوظيفة" : "Select position"} />
                  </SelectTrigger>
                  <SelectContent>
                    {positions.map((pos) => (
                      <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cv">{language === "ar" ? "رفع السيرة الذاتية" : "Upload CV"}</Label>
              <div className="relative">
                <input
                  id="cv"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  data-testid="input-cv"
                />
                <div className={`flex items-center gap-3 p-4 border border-dashed border-border/50 rounded-lg bg-background/30 backdrop-blur-sm hover:bg-background/50 hover:border-primary/30 transition-all duration-300 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Upload className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    {fileName || (language === "ar" ? "اسحب سيرتك الذاتية هنا أو انقر للرفع (PDF, DOC)" : "Drop your CV here or click to upload (PDF, DOC)")}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">{language === "ar" ? "رسالة تغطية (اختياري)" : "Cover Letter (Optional)"}</Label>
              <Textarea
                id="message"
                placeholder={language === "ar" ? "أخبرنا عن نفسك..." : "Tell us about yourself..."}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all duration-300"
                data-testid="input-message"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20"
              disabled={isSubmitting}
              data-testid="button-submit-application"
            >
              {isSubmitting ? (
                <>{language === "ar" ? "جاري المعالجة..." : "Processing..."}</>
              ) : (
                <>
                  <CheckCircle className={`h-5 w-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {language === "ar" ? "إرسال الطلب" : "Submit Application"}
                </>
              )}
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}
