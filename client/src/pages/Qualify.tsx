/*
 * Qualify Page - Lead Qualification Form
 * Coleta dores do negócio para qualificar leads
 * Simples, funcional, sem dependências complexas
 */

import { useState } from 'react';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { GoogleLoginButton } from '@/components/GoogleLoginButton';
import { GoogleOAuthProvider } from '@react-oauth/google';

interface FormData {
  email: string;
  name: string;
  company: string;
  industry: string;
  mainChallenge: string;
  timeWasted: string;
  moneyLost: string;
  employeeCount: string;
  wantReduceHeadcount: string;
}

export default function Qualify() {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [priority, setPriority] = useState('');

  const [formData, setFormData] = useState<FormData>({
    email: '',
    name: '',
    company: '',
    industry: '',
    mainChallenge: '',
    timeWasted: '',
    moneyLost: '',
    employeeCount: '',
    wantReduceHeadcount: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGoogleSuccess = (email: string, name: string) => {
    setFormData(prev => ({
      ...prev,
      email,
      name,
    }));
    setStep(2);
    toast.success('Email e nome preenchidos automaticamente!');
  };

  const handleGoogleError = (error: string) => {
    console.error('Google login error:', error);
  };

  const calculateScore = (): { score: number; priority: string } => {
    let calculatedScore = 0;

    // Pontuação baseada em respostas
    if (formData.mainChallenge.length > 20) calculatedScore += 20;
    if (formData.timeWasted.length > 20) calculatedScore += 20;
    if (formData.moneyLost.length > 20) calculatedScore += 20;
    if (formData.employeeCount && parseInt(formData.employeeCount) > 10) calculatedScore += 15;
    if (formData.wantReduceHeadcount === 'sim' || formData.wantReduceHeadcount === 'yes' || formData.wantReduceHeadcount === 'sí') calculatedScore += 25;

    const calculatedPriority =
      calculatedScore >= 80 ? 'hot' :
      calculatedScore >= 60 ? 'high' :
      calculatedScore >= 40 ? 'medium' : 'low';

    return { score: calculatedScore, priority: calculatedPriority };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Calcular score
      const { score: calculatedScore, priority: calculatedPriority } = calculateScore();

      // Enviar para API (salvar no banco + enviar email)
      const response = await fetch('/api/leads/qualify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          score: calculatedScore,
          priority: calculatedPriority,
        }),
      });

      if (!response.ok) {
        throw new Error('Erro ao qualificar lead');
      }

      setScore(calculatedScore);
      setPriority(calculatedPriority);
      setSubmitted(true);

      toast.success(t.qualify.success, {
        description: `Score: ${calculatedScore}/100`,
      });
    } catch (error) {
      console.error('Erro ao qualificar lead:', error);
      toast.error(t.qualify.error);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  if (submitted) {
    return (
      <>
        <Header />
      <div className="min-h-screen bg-background pt-20 sm:pt-32 pb-16 sm:pb-20">
        <div className="container max-w-2xl mx-auto px-4 sm:px-6">
            <div className="text-center">
              <CheckCircle2 className="w-12 sm:w-16 h-12 sm:h-16 text-[oklch(0.865_0.127_192.524)] mx-auto mb-4 sm:mb-6" />
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                {t.qualify.success}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8">
                Score: {score}/100 - {priority.toUpperCase()}
              </p>
              <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8">
                Verifique seu email para os próximos passos.
              </p>
              <a href="/" className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-[oklch(0.865_0.127_192.524)] text-white rounded-lg text-sm sm:text-base font-semibold hover:opacity-90 transition-opacity">
                Voltar ao Início
              </a>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background pt-20 sm:pt-32 pb-16 sm:pb-20">
        <div className="container max-w-2xl mx-auto px-4 sm:px-6">
          <div className="mb-8 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
              {t.qualify.title}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
              {t.qualify.subtitle}
            </p>

            {/* Progress Bar */}
            <div className="mb-6 sm:mb-8">
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <span className="text-xs sm:text-sm text-muted-foreground">
                  {t.qualify.step} {step} {t.qualify.of} 4
                </span>
                <span className="text-xs sm:text-sm text-muted-foreground">
                  {Math.round((step / 4) * 100)}%
                </span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-[oklch(0.865_0.127_192.524)] transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
            {/* Step 1 */}
            {step === 1 && (
              <div className="space-y-4 sm:space-y-6">
                <div className="p-4 sm:p-6 bg-muted/50 rounded-lg border border-muted-foreground/10">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">Ou faça login com Google para preencher automaticamente:</p>
                  <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ''}>
                    <GoogleLoginButton
                      onSuccess={handleGoogleSuccess}
                      onError={handleGoogleError}
                    />
                  </GoogleOAuthProvider>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-muted-foreground/20"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-background text-muted-foreground">ou preencha manualmente</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                    {t.qualify.name} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder={t.qualify.name}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-muted border border-muted-foreground/20 rounded-lg text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:border-[oklch(0.865_0.127_192.524)] focus:ring-1 focus:ring-[oklch(0.865_0.127_192.524)]/50"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                    {t.qualify.email} *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder={t.qualify.email}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-muted border border-muted-foreground/20 rounded-lg text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:border-[oklch(0.865_0.127_192.524)] focus:ring-1 focus:ring-[oklch(0.865_0.127_192.524)]/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t.qualify.company}
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder={t.qualify.company}
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-[oklch(0.865_0.127_192.524)]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t.qualify.industry}
                  </label>
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground focus:outline-none focus:border-[oklch(0.865_0.127_192.524)]"
                  >
                    <option value="">{t.qualify.selectIndustry}</option>
                    <option value="saas">{t.qualify.industries.saas}</option>
                    <option value="ecommerce">{t.qualify.industries.ecommerce}</option>
                    <option value="agency">{t.qualify.industries.agency}</option>
                    <option value="consulting">{t.qualify.industries.consulting}</option>
                    <option value="services">{t.qualify.industries.services}</option>
                    <option value="other">{t.qualify.industries.other}</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t.qualify.mainChallenge}
                  </label>
                  <textarea
                    name="mainChallenge"
                    placeholder={t.qualify.mainChallenge}
                    value={formData.mainChallenge}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-[oklch(0.865_0.127_192.524)]"
                  />
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t.qualify.timeWasted}
                  </label>
                  <textarea
                    name="timeWasted"
                    placeholder={t.qualify.timeWasted}
                    value={formData.timeWasted}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-[oklch(0.865_0.127_192.524)]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t.qualify.moneyLost}
                  </label>
                  <textarea
                    name="moneyLost"
                    placeholder={t.qualify.moneyLost}
                    value={formData.moneyLost}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-[oklch(0.865_0.127_192.524)]"
                  />
                </div>
              </div>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t.qualify.employeeCount}
                  </label>
                  <input
                    type="number"
                    name="employeeCount"
                    placeholder={t.qualify.employeeCount}
                    value={formData.employeeCount}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-[oklch(0.865_0.127_192.524)]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t.qualify.wantReduceHeadcount}
                  </label>
                  <select
                    name="wantReduceHeadcount"
                    value={formData.wantReduceHeadcount}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-muted border border-muted-foreground/20 rounded-lg text-sm sm:text-base text-foreground focus:outline-none focus:border-[oklch(0.865_0.127_192.524)] focus:ring-1 focus:ring-[oklch(0.865_0.127_192.524)]/50"
                  >
                    <option value="">Selecione...</option>
                    <option value="yes">{t.qualify.yes}</option>
                    <option value="no">{t.qualify.no}</option>
                  </select>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 justify-between pt-6 sm:pt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-4 sm:px-8 py-2.5 sm:py-3 border border-muted-foreground/20 rounded-lg text-sm sm:text-base text-foreground font-semibold hover:bg-muted transition-colors"
                >
                  Voltar
                </button>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full sm:w-auto sm:ml-auto px-4 sm:px-8 py-2.5 sm:py-3 bg-[oklch(0.865_0.127_192.524)] text-white rounded-lg text-sm sm:text-base font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  {t.qualify.next}
                  <ChevronRight className="w-4 sm:w-5 h-4 sm:h-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto sm:ml-auto px-4 sm:px-8 py-2.5 sm:py-3 bg-[oklch(0.865_0.127_192.524)] text-white rounded-lg text-sm sm:text-base font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {loading ? 'Enviando...' : t.qualify.submit}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
