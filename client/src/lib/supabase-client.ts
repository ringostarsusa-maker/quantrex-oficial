/**
 * Supabase Client para Frontend
 * Integração com Supabase PostgreSQL
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let _supabase: SupabaseClient | null = null;
let _warnedOnce = false;

function getSupabaseClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!_supabase) {
    _supabase = createClient(supabaseUrl, supabaseAnonKey);
  }
  return _supabase;
}

export function isSupabaseConfigured(): boolean {
  return !!(supabaseUrl && supabaseAnonKey);
}

export const supabase = getSupabaseClient();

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
    if (!supabase) throw new Error('Supabase is not configured');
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
    if (!supabase) throw new Error('Supabase is not configured');
    try {
      const { data: lead, error } = await supabase
        .from('leads')
        .select('*')
        .eq('email', email)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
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
    if (!supabase) throw new Error('Supabase is not configured');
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
    if (!supabase) throw new Error('Supabase is not configured');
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
    if (!supabase) throw new Error('Supabase is not configured');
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
    if (!supabase) throw new Error('Supabase is not configured');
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
    if (!supabase) throw new Error('Supabase is not configured');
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

export default supabase;
