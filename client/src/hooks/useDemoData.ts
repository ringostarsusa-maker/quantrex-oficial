import { useState, useEffect } from 'react';
import { useDemoMode } from '@/contexts/DemoModeContext';

interface DemoMetric {
  id: string;
  name: string;
  value: number;
  formattedValue: string;
  change: number;
  changeType: 'increase' | 'decrease';
  target: number;
  progress: number;
  trend: number[];
  category: string;
}

interface FunnelStage {
  stage: string;
  value: number;
  percentage: number;
}

interface Insight {
  id: string;
  type: 'opportunity' | 'warning' | 'success';
  severity: 'high' | 'medium' | 'low' | 'info';
  title: string;
  description: string;
  impact: string;
}

interface DemoData {
  metrics: DemoMetric[];
  funnel: FunnelStage[];
  insights: Insight[];
  revenueBySource: { source: string; value: number; percentage: number }[];
  loading: boolean;
  error: string | null;
}

export function useDemoData(): DemoData {
  const { isDemoMode } = useDemoMode();
  const [data, setData] = useState<DemoData>({
    metrics: [],
    funnel: [],
    insights: [],
    revenueBySource: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/demo/metrics');
        if (!response.ok) throw new Error('Failed to fetch demo data');
        const result = await response.json();
        
        setData({
          metrics: result.metrics || [],
          funnel: result.funnel || [],
          insights: result.insights || [],
          revenueBySource: result.revenueBySource || [],
          loading: false,
          error: null,
        });
      } catch (err) {
        setData(prev => ({
          ...prev,
          loading: false,
          error: err instanceof Error ? err.message : 'Unknown error',
        }));
      }
    };

    if (isDemoMode) {
      fetchData();
    }
  }, [isDemoMode]);

  return data;
}

export function usePerformanceData() {
  const [data, setData] = useState<{ name: string; visitors: number; leads: number; sales: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/demo/metrics');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        
        const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'];
        const visitorsMetric = result.metrics?.find((m: DemoMetric) => m.id === 'visitors');
        const leadsMetric = result.metrics?.find((m: DemoMetric) => m.id === 'leads');
        
        if (visitorsMetric?.trend && leadsMetric?.trend) {
          const performanceData = months.map((name, i) => ({
            name,
            visitors: visitorsMetric.trend[i] || Math.round(visitorsMetric.value * (0.5 + i * 0.1)),
            leads: leadsMetric.trend[i] || Math.round(leadsMetric.value * (0.5 + i * 0.1)),
            sales: Math.round((leadsMetric.trend[i] || leadsMetric.value * 0.5) * 0.1),
          }));
          setData(performanceData);
        }
      } catch {
        const fallbackData = [
          { name: 'Jan', visitors: 4000, leads: 240, sales: 24 },
          { name: 'Fev', visitors: 3000, leads: 198, sales: 21 },
          { name: 'Mar', visitors: 5000, leads: 380, sales: 35 },
          { name: 'Abr', visitors: 4500, leads: 320, sales: 32 },
          { name: 'Mai', visitors: 6000, leads: 450, sales: 48 },
          { name: 'Jun', visitors: 5500, leads: 420, sales: 45 },
          { name: 'Jul', visitors: 7000, leads: 520, sales: 58 },
        ];
        setData(fallbackData);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading };
}
