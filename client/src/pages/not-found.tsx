import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const { language, isRTL } = useLanguage();
  
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <Card className={`w-full max-w-md mx-4 ${isRTL ? 'text-right' : ''}`}>
        <CardContent className="pt-6">
          <div className={`flex mb-4 gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <AlertCircle className="h-8 w-8 text-destructive" />
            <h1 className="text-2xl font-bold text-foreground">
              {language === "ar" ? "404 الصفحة غير موجودة" : "404 Page Not Found"}
            </h1>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            {language === "ar" 
              ? "الصفحة التي تبحث عنها غير موجودة أو تم نقلها."
              : "The page you are looking for does not exist or has been moved."
            }
          </p>
          
          <Link href="/">
            <Button className="mt-6 w-full" data-testid="button-go-home">
              <Home className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {language === "ar" ? "العودة للرئيسية" : "Go to Homepage"}
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
