// Quantrex LLC - Home Page
// Design: Corporate Futurism - Página principal com todas as seções


import { Header } from "@/components/Header";
import { SandboxBanner } from "@/components/SandboxBanner";
import { HeroSection } from "@/components/HeroSection";
import { ProcessSection } from "@/components/ProcessSection";
import { SingleSourceSection } from "@/components/SingleSourceSection";
import { ScorecardSection } from "@/components/ScorecardSection";
import { TechnologySection } from "@/components/TechnologySection";
import { CTASection } from "@/components/CTASection";
import { FAQSection } from "@/components/FAQSection";
import { ChaosVsQuantrexSection } from "@/components/ChaosVsQuantrexSection";
import { SaaSSection } from "@/components/SaaSSection";
import { Footer } from "@/components/Footer";
// Removed: DynamicWidgets - Replaced with intelligent Claude automation



export default function Home() {


  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <SandboxBanner />
        <HeroSection />
        <ChaosVsQuantrexSection />
        <SaaSSection />
        <ProcessSection />
        <SingleSourceSection />
        <ScorecardSection />
        <TechnologySection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
      
      {/* Dynamic Widgets removed - Using IntelligentAutomation component instead */}
    </div>
  );
}
