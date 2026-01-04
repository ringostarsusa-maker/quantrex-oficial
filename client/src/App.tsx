// Quantrex LLC - Main App Component
// Design: Futuristic Dark Premium - Preto, Dourado, Ciano Neon

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { DemoModeProvider } from "./contexts/DemoModeContext";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { UpgradePrompt } from "./components/UpgradePrompt";
import Home from "./pages/Home";
import About from "./pages/About";
import Features from "./pages/Features";
import Solutions from "./pages/Solutions";
import CaseStudies from "./pages/CaseStudies";
import Dashboard from "./pages/Dashboard";
import Integrations from "./pages/Integrations";
import Qualify from "./pages/Qualify";
import Analytics from "./pages/Analytics";
import Onboarding from "./pages/Onboarding";
import AdminDashboard from "./pages/AdminDashboard";
import Support from "./pages/Support";
import Status from "./pages/Status";
import AdminIntegrations from "./pages/AdminIntegrations";
import AdminLeads from "./pages/AdminLeads";
import BillingDashboard from "./pages/BillingDashboard";
import Pricing from "./pages/Pricing";
import WelcomeDashboard from "./pages/WelcomeDashboard";
import Oliver from "./pages/Oliver";
import Notebook from "./pages/Notebook";
import DemoMode from "./pages/DemoMode";
import Login from "./pages/Login";
import DashboardLayout from "@/components/DashboardLayout";

// Placeholder pages for dashboard routes
function MetricsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Métricas</h1>
        <p className="text-muted-foreground">Página de métricas em desenvolvimento...</p>
      </div>
    </DashboardLayout>
  );
}

function GoalsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Metas</h1>
        <p className="text-muted-foreground">Página de metas em desenvolvimento...</p>
      </div>
    </DashboardLayout>
  );
}

function InsightsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Insights</h1>
        <p className="text-muted-foreground">Página de insights em desenvolvimento...</p>
      </div>
    </DashboardLayout>
  );
}

function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Relatórios</h1>
        <p className="text-muted-foreground">Página de relatórios em desenvolvimento...</p>
      </div>
    </DashboardLayout>
  );
}

function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
        <p className="text-muted-foreground">Página de configurações em desenvolvimento...</p>
      </div>
    </DashboardLayout>
  );
}

function Router() {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/about" component={About} />
      <Route path="/features" component={Features} />
      <Route path="/solutions" component={Solutions} />
      <Route path="/case-studies" component={CaseStudies} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/qualify" component={Qualify} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/support" component={Support} />
      <Route path="/status" component={Status} />
      <Route path="/admin/integrations" component={AdminIntegrations} />
      
      {/* Dashboard routes (protected) */}
      <Route path="/dashboard/welcome" component={WelcomeDashboard} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/dashboard/metrics" component={MetricsPage} />
      <Route path="/dashboard/integrations" component={Integrations} />
      <Route path="/dashboard/goals" component={GoalsPage} />
      <Route path="/dashboard/insights" component={InsightsPage} />
      <Route path="/dashboard/reports" component={ReportsPage} />
      <Route path="/dashboard/settings" component={SettingsPage} />
      <Route path="/dashboard/oliver" component={Oliver} />
      <Route path="/dashboard/notebook" component={Notebook} />
      <Route path="/dashboard/demo" component={DemoMode} />
      <Route path="/sandbox" component={DemoMode} />
      
      {/* Admin routes */}
      <Route path="/admin/leads" component={AdminLeads} />
      <Route path="/admin/billing" component={BillingDashboard} />
      
      {/* Fallback routes */}
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <DemoModeProvider>
            <TooltipProvider>
              <Toaster 
                theme="dark"
                toastOptions={{
                  style: {
                    background: 'oklch(0.12 0.008 285.823 / 0.95)',
                    border: '1px solid oklch(1 0 0 / 0.1)',
                    color: 'oklch(0.95 0.005 286.375)',
                  },
                }}
              />
              <Router />
              <UpgradePrompt />
              <WhatsAppButton />
            </TooltipProvider>
          </DemoModeProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
