import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FlaskConical, LogIn, ArrowRight, Shield, Zap, Users } from "lucide-react";
import { useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { getLoginUrl } from "@/const";
import { motion } from "framer-motion";

export default function Login() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  
  const loginUrl = getLoginUrl();
  const isOAuthConfigured = loginUrl !== '/login';

  const handleDemoMode = () => {
    setLocation("/dashboard/demo");
  };

  const handleOAuthLogin = () => {
    if (isOAuthConfigured) {
      window.location.href = loginUrl;
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[oklch(0.08_0.005_285.823)]">
      <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.865_0.127_192.524/0.05)] via-transparent to-[oklch(0.795_0.145_85.873/0.05)]" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <Card className="border-[oklch(1_0_0/0.1)] bg-[oklch(0.12_0.008_285.823/0.95)] backdrop-blur-xl shadow-2xl">
          <CardHeader className="text-center pb-2">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <img 
                  src="/images/quantrex-logo-new.png" 
                  alt="Quantrex" 
                  className="h-16 w-auto"
                />
                <div className="absolute inset-0 bg-[oklch(0.865_0.127_192.524/0.3)] blur-xl opacity-50" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              <span>Quantr</span>
              <span className="text-[oklch(0.865_0.127_192.524)]">ex</span>
            </CardTitle>
            <CardDescription className="text-muted-foreground mt-2">
              {t.hero?.subtitle || "Plataforma de analytics e gestão de leads"}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6 pt-4">
            <Button
              onClick={handleDemoMode}
              className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-[oklch(0.865_0.127_192.524)] to-[oklch(0.75_0.15_192.524)] hover:from-[oklch(0.8_0.127_192.524)] hover:to-[oklch(0.7_0.15_192.524)] text-[oklch(0.1_0.02_192.524)] shadow-lg shadow-[oklch(0.865_0.127_192.524/0.3)] transition-all duration-300"
            >
              <FlaskConical className="w-5 h-5 mr-2" />
              {t.sandbox?.button || "Entrar no Sandbox"}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-[oklch(0.865_0.127_192.524)]" />
                100% Seguro
              </span>
              <span className="flex items-center gap-1">
                <Zap className="w-3 h-3 text-[oklch(0.795_0.145_85.873)]" />
                Dados Fictícios
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3 text-[oklch(0.865_0.127_192.524)]" />
                Sem Cadastro
              </span>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[oklch(1_0_0/0.1)]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[oklch(0.12_0.008_285.823)] px-2 text-muted-foreground">
                  ou
                </span>
              </div>
            </div>

            {isOAuthConfigured ? (
              <Button
                onClick={handleOAuthLogin}
                variant="outline"
                className="w-full h-12 border-[oklch(1_0_0/0.15)] bg-[oklch(1_0_0/0.03)] hover:bg-[oklch(1_0_0/0.08)] text-foreground"
              >
                <LogIn className="w-4 h-4 mr-2" />
                {t.nav?.signIn || "Entrar com Conta"}
              </Button>
            ) : (
              <div className="text-center p-4 rounded-lg bg-[oklch(0.795_0.145_85.873/0.1)] border border-[oklch(0.795_0.145_85.873/0.2)]">
                <p className="text-sm text-[oklch(0.795_0.145_85.873)]">
                  Login com conta estará disponível em breve.
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Use o Sandbox para explorar todas as funcionalidades!
                </p>
              </div>
            )}

            <div className="text-center">
              <Button
                variant="link"
                onClick={() => setLocation("/")}
                className="text-muted-foreground hover:text-[oklch(0.865_0.127_192.524)]"
              >
                Voltar para o início
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
