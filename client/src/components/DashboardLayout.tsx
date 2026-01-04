import { useAuth } from "@/_core/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { getLoginUrl } from "@/const";
import { useIsMobile } from "@/hooks/useMobile";
import { 
  LayoutDashboard, 
  LogOut, 
  PanelLeft, 
  BarChart3,
  Plug,
  Target,
  FileText,
  Lightbulb,
  Settings,
  Building2,
  Bell,
  ChevronDown,
  Beaker,
} from "lucide-react";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { DashboardLayoutSkeleton } from './DashboardLayoutSkeleton';
import { Button } from "./ui/button";
import { LanguageSelector } from "./LanguageSelector";
import { OnboardingModal } from "./OnboardingModal";
import { useDemoMode } from "@/contexts/DemoModeContext";
import { OliverWidget } from "./OliverWidget";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
  { icon: BarChart3, label: "Métricas", path: "/dashboard/metrics" },
  { icon: Plug, label: "Integrações", path: "/dashboard/integrations" },
  { icon: Target, label: "Metas", path: "/dashboard/goals" },
  { icon: Lightbulb, label: "Insights", path: "/dashboard/insights" },
  { icon: FileText, label: "Relatórios", path: "/dashboard/reports" },
  { icon: Beaker, label: "Modo Demo", path: "/dashboard/demo" },
];

const SIDEBAR_WIDTH_KEY = "sidebar-width";
const DEFAULT_WIDTH = 260;
const MIN_WIDTH = 200;
const MAX_WIDTH = 400;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = localStorage.getItem(SIDEBAR_WIDTH_KEY);
    return saved ? parseInt(saved, 10) : DEFAULT_WIDTH;
  });
  const { loading, user } = useAuth();
  const { isDemoMode, enableDemoMode } = useDemoMode();
  const [location] = useLocation();

  const isDemoRoute = location === '/dashboard/demo' || location.startsWith('/dashboard/demo') || location === '/sandbox';

  useEffect(() => {
    localStorage.setItem(SIDEBAR_WIDTH_KEY, sidebarWidth.toString());
  }, [sidebarWidth]);

  useEffect(() => {
    if (isDemoRoute && !isDemoMode) {
      enableDemoMode();
    }
  }, [isDemoRoute, isDemoMode, enableDemoMode]);

  if (loading && !isDemoRoute) {
    return <DashboardLayoutSkeleton />
  }

  const demoUser = {
    id: 'demo-user-001',
    name: 'Usuário Demo',
    email: 'demo@quantrex.ai',
    avatar: null,
  };

  const effectiveUser = isDemoRoute ? (user || demoUser) : user;

  if (!effectiveUser) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-white">
        <div className="flex flex-col items-center gap-8 p-8 max-w-md w-full">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
              <img 
                src="/images/quantrex-logo.png" 
                alt="Quantrex" 
                className="h-12 w-auto"
              />
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-gray-900">Quantr</span>
                <span className="text-blue-600">ex</span>
              </span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-center text-gray-900">
              Transforme seu negocio
            </h1>
            <p className="text-sm text-gray-500 text-center max-w-sm">
              O acesso ao dashboard requer autenticação. Clique abaixo para fazer login.
            </p>
          </div>
          <Button
            onClick={() => {
              window.location.href = getLoginUrl();
            }}
            size="lg"
            className="w-full bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all rounded-full"
          >
            Entrar
          </Button>
          <Link href="/" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
            ← Voltar para a página inicial
          </Link>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": `${sidebarWidth}px`,
        } as CSSProperties
      }
    >
      <DashboardLayoutContent setSidebarWidth={setSidebarWidth}>
        {children}
      </DashboardLayoutContent>
    </SidebarProvider>
  );
}

type DashboardLayoutContentProps = {
  children: React.ReactNode;
  setSidebarWidth: (width: number) => void;
};

function DashboardLayoutContent({
  children,
  setSidebarWidth,
}: DashboardLayoutContentProps) {
  const { user, logout } = useAuth();
  const [location, setLocation] = useLocation();
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const { isDemoMode } = useDemoMode();
  const [showOnboarding, setShowOnboarding] = useState(() => {
    const completed = localStorage.getItem('onboarding-completed');
    return !completed && !isDemoMode;
  });

  useEffect(() => {
    if (isDemoMode) {
      setShowOnboarding(false);
    }
  }, [isDemoMode]);
  const activeMenuItem = menuItems.find(item => 
    item.path === location || (item.path !== "/dashboard" && location.startsWith(item.path))
  ) || menuItems[0];
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isCollapsed) {
      setIsResizing(false);
    }
  }, [isCollapsed]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const sidebarLeft = sidebarRef.current?.getBoundingClientRect().left ?? 0;
      const newWidth = e.clientX - sidebarLeft;
      if (newWidth >= MIN_WIDTH && newWidth <= MAX_WIDTH) {
        setSidebarWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isResizing, setSidebarWidth]);

  const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <>
      <OnboardingModal 
        isOpen={showOnboarding} 
        onClose={() => setShowOnboarding(false)} 
      />
      <div className="relative" ref={sidebarRef}>
        <Sidebar
          collapsible="icon"
          className="border-r border-gray-200 bg-white"
          disableTransition={isResizing}
        >
          <SidebarHeader className="h-16 justify-center border-b border-gray-100">
            <div className="flex items-center gap-3 px-2 transition-all w-full">
              <button
                onClick={toggleSidebar}
                className="h-8 w-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shrink-0"
                aria-label="Toggle navigation"
              >
                <PanelLeft className="h-4 w-4 text-gray-500" />
              </button>
              {!isCollapsed ? (
                <Link href="/" className="flex items-center gap-2 flex-1 min-w-0">
                  <img 
                    src="/images/quantrex-logo.png" 
                    alt="Quantrex" 
                    className="h-7 w-7 object-contain flex-shrink-0"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <span className="font-bold tracking-tight whitespace-nowrap">
                    <span className="text-gray-900 dark:text-white">Quantr</span>
                    <span className="text-blue-600">ex</span>
                  </span>
                </Link>
              ) : null}
            </div>
          </SidebarHeader>

          <SidebarContent className="gap-0 py-4">
            <SidebarMenu className="px-2 space-y-1">
              {menuItems.map(item => {
                const isActive = item.path === location || 
                  (item.path !== "/dashboard" && location.startsWith(item.path));
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      isActive={isActive}
                      onClick={() => setLocation(item.path)}
                      tooltip={item.label}
                      className={`h-10 transition-all font-medium rounded-lg ${
                        isActive 
                          ? "bg-blue-50 text-blue-600 hover:bg-blue-100" 
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      <item.icon
                        className={`h-5 w-5 ${isActive ? "text-blue-600" : "text-gray-400"}`}
                      />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarContent>

          <SidebarFooter className="p-3 border-t border-gray-100">
            <SidebarMenu className="px-0">
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => setLocation("/dashboard/settings")}
                  tooltip="Configurações"
                  className="h-10 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg"
                >
                  <Settings className="h-5 w-5 text-gray-400" />
                  <span>Configurações</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-gray-50 transition-colors w-full text-left group-data-[collapsible=icon]:justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 mt-2">
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarImage src={user?.avatarUrl || undefined} />
                    <AvatarFallback className="bg-blue-100 text-blue-600 text-sm font-medium">
                      {getInitials(user?.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
                    <p className="text-sm font-medium truncate leading-none text-gray-900">
                      {user?.name || "Usuário"}
                    </p>
                    <p className="text-xs text-gray-500 truncate mt-1">
                      {user?.email || "-"}
                    </p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-gray-400 group-data-[collapsible=icon]:hidden" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => setLocation("/dashboard/settings")}
                  className="cursor-pointer"
                >
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Configurações</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={logout}
                  className="cursor-pointer text-red-600 focus:text-red-600"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sair</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>
        <div
          className={`absolute top-0 right-0 w-1 h-full cursor-col-resize hover:bg-blue-500/20 transition-colors ${isCollapsed ? "hidden" : ""}`}
          onMouseDown={() => {
            if (isCollapsed) return;
            setIsResizing(true);
          }}
          style={{ zIndex: 50 }}
        />
      </div>

      <SidebarInset className="bg-gray-50">
        {/* Top Bar */}
        <div className="flex border-b border-gray-200 h-14 items-center justify-between bg-white px-4 sticky top-0 z-40">
          <div className="flex items-center gap-3">
            {isMobile && (
              <SidebarTrigger className="h-9 w-9 rounded-lg" />
            )}
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-gray-400" />
              <span className="font-medium text-gray-900">
                {activeMenuItem?.label ?? "Dashboard"}
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <LanguageSelector />
            <Button variant="ghost" size="icon" className="relative text-gray-500 hover:text-gray-900">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
          </div>
        </div>
        
        <main className="flex-1 p-4 lg:p-6">{children}</main>
        
        <OliverWidget />
      </SidebarInset>
    </>
  );
}
