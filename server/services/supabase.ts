/**
 * Supabase Client Service
 * Integração com Supabase PostgreSQL para armazenamento de dados
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase credentials are not configured');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Leads Service - Operações com leads qualificados
 */
export const leadsService = {
  /**
   * Criar novo lead
   */
  async createLead(data: {
    email: string;
    name: string;
    company: string;
    industry: string;
    painPoints: string;
    timeWasted: number;
    moneyLost: number;
    employeeCount: number;
    wantReduceHeadcount: boolean;
    mainChallenge: string;
    score: number;
    priority: 'low' | 'medium' | 'high' | 'hot';
    source: string;
    notes?: string;
  }) {
    try {
      const { data: lead, error } = await supabase
        .from('leads')
        .insert([
          {
            email: data.email,
            name: data.name,
            company: data.company,
            industry: data.industry,
            pain_points: data.painPoints,
            time_wasted: data.timeWasted,
            money_lost: data.moneyLost,
            employee_count: data.employeeCount,
            want_reduce_headcount: data.wantReduceHeadcount,
            main_challenge: data.mainChallenge,
            score: data.score,
            priority: data.priority,
            source: data.source,
            notes: data.notes,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return lead;
    } catch (error) {
      console.error('Error creating lead:', error);
      throw error;
    }
  },

  /**
   * Buscar lead por email
   */
  async getLeadByEmail(email: string) {
    try {
      const { data: lead, error } = await supabase
        .from('leads')
        .select('*')
        .eq('email', email)
        .single();

      if (error && error.code !== 'PGRST116') throw error; // PGRST116 = not found
      return lead || null;
    } catch (error) {
      console.error('Error fetching lead by email:', error);
      throw error;
    }
  },

  /**
   * Buscar lead por ID
   */
  async getLeadById(id: string) {
    try {
      const { data: lead, error } = await supabase
        .from('leads')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return lead;
    } catch (error) {
      console.error('Error fetching lead by ID:', error);
      throw error;
    }
  },

  /**
   * Listar todos os leads com filtros
   */
  async listLeads(filters?: {
    priority?: 'low' | 'medium' | 'high' | 'hot';
    status?: 'new' | 'contacted' | 'qualified' | 'converted';
    limit?: number;
    offset?: number;
  }) {
    try {
      let query = supabase.from('leads').select('*');

      if (filters?.priority) {
        query = query.eq('priority', filters.priority);
      }

      if (filters?.status) {
        query = query.eq('status', filters.status);
      }

      if (filters?.limit) {
        query = query.limit(filters.limit);
      }

      if (filters?.offset) {
        query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1);
      }

      const { data: leads, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      return leads || [];
    } catch (error) {
      console.error('Error listing leads:', error);
      throw error;
    }
  },

  /**
   * Atualizar lead
   */
  async updateLead(id: string, data: Partial<any>) {
    try {
      const { data: lead, error } = await supabase
        .from('leads')
        .update({
          ...data,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return lead;
    } catch (error) {
      console.error('Error updating lead:', error);
      throw error;
    }
  },

  /**
   * Registrar interação com lead
   */
  async recordInteraction(leadId: string, type: 'chat' | 'email' | 'call' | 'demo', notes?: string) {
    try {
      const { data: interaction, error } = await supabase
        .from('lead_interactions')
        .insert([
          {
            lead_id: leadId,
            type,
            notes,
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return interaction;
    } catch (error) {
      console.error('Error recording interaction:', error);
      throw error;
    }
  },

  /**
   * Obter histórico de interações de um lead
   */
  async getLeadInteractions(leadId: string) {
    try {
      const { data: interactions, error } = await supabase
        .from('lead_interactions')
        .select('*')
        .eq('lead_id', leadId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return interactions || [];
    } catch (error) {
      console.error('Error fetching lead interactions:', error);
      throw error;
    }
  },
};

/**
 * Billing Service - Operações com billing
 */
export const billingService = {
  /**
   * Criar conta de billing para novo usuário
   */
  async createBillingAccount(userId: string, email: string) {
    try {
      const { data: account, error } = await supabase
        .from('billing_accounts')
        .insert([
          {
            user_id: userId,
            email,
            trial_ends_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 dias
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return account;
    } catch (error) {
      console.error('Error creating billing account:', error);
      throw error;
    }
  },

  /**
   * Registrar uso de serviço
   */
  async trackUsage(userId: string, service: string, quantity: number, costBase: number) {
    try {
      const costWithMarkup = costBase * 1.25; // 25% markup

      const { data: log, error } = await supabase
        .from('usage_logs')
        .insert([
          {
            user_id: userId,
            service,
            quantity,
            cost_base: costBase,
            cost_with_markup: costWithMarkup,
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return log;
    } catch (error) {
      console.error('Error tracking usage:', error);
      throw error;
    }
  },

  /**
   * Obter uso mensal
   */
  async getMonthlyUsage(userId: string, month?: Date) {
    try {
      const date = month || new Date();
      const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1).toISOString();
      const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).toISOString();

      const { data: usage, error } = await supabase
        .from('usage_logs')
        .select('*')
        .eq('user_id', userId)
        .gte('created_at', startOfMonth)
        .lte('created_at', endOfMonth);

      if (error) throw error;

      const totalCostBase = usage?.reduce((sum: number, log: any) => sum + log.cost_base, 0) || 0;
      const totalCostWithMarkup = usage?.reduce((sum: number, log: any) => sum + log.cost_with_markup, 0) || 0;

      return {
        usage: usage || [],
        totalCostBase,
        totalCostWithMarkup,
        markup: totalCostWithMarkup - totalCostBase,
      };
    } catch (error) {
      console.error('Error getting monthly usage:', error);
      throw error;
    }
  },
};

export default supabase;
