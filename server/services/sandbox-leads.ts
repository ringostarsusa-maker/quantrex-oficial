/**
 * Sandbox Leads Service
 * Gerencia leads fictícios para demonstração do sistema
 * Dados persistidos no PostgreSQL local do Replit
 */

import { 
  getSandboxDb, 
  initSandboxTables,
  sandboxLeads, 
  sandboxActivities, 
  sandboxDeals,
  eq,
  desc,
  type SandboxLead as DBSandboxLead,
  type SandboxActivity as DBSandboxActivity,
  type SandboxDeal as DBSandboxDeal,
} from "../sandbox-db";

export interface SandboxLead {
  id: string;
  session_id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  segment: 'enterprise' | 'mid_market' | 'smb' | 'startup';
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  value: number;
  score: number;
  priority: 'low' | 'medium' | 'high' | 'hot';
  source: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface SandboxActivity {
  id: string;
  session_id: string;
  lead_id: string | null;
  type: 'call' | 'email' | 'meeting' | 'note' | 'stage_change' | 'deal_created';
  description: string;
  metadata: Record<string, any>;
  created_at: string;
}

export interface SandboxDeal {
  id: string;
  session_id: string;
  lead_id: string;
  title: string;
  value: number;
  stage: 'discovery' | 'proposal' | 'negotiation' | 'contract' | 'closed_won' | 'closed_lost';
  probability: number;
  expected_close_date: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

const DEMO_COMPANIES = [
  { name: 'TechScale Ltda', segment: 'enterprise' as const },
  { name: 'Inovação Digital SA', segment: 'enterprise' as const },
  { name: 'StartupBR Tech', segment: 'startup' as const },
  { name: 'Grupo Alfa Comercial', segment: 'mid_market' as const },
  { name: 'Consultoria Beta', segment: 'smb' as const },
  { name: 'Logística Express', segment: 'mid_market' as const },
  { name: 'FinTech Solutions', segment: 'enterprise' as const },
  { name: 'E-commerce Brasil', segment: 'mid_market' as const },
  { name: 'AgriTech Farms', segment: 'smb' as const },
  { name: 'HealthTech Med', segment: 'startup' as const },
];

const DEMO_NAMES = [
  { first: 'Carlos', last: 'Silva' },
  { first: 'Ana', last: 'Oliveira' },
  { first: 'Roberto', last: 'Santos' },
  { first: 'Mariana', last: 'Costa' },
  { first: 'Fernando', last: 'Lima' },
  { first: 'Juliana', last: 'Pereira' },
  { first: 'Ricardo', last: 'Almeida' },
  { first: 'Patrícia', last: 'Rodrigues' },
  { first: 'Marcelo', last: 'Ferreira' },
  { first: 'Camila', last: 'Martins' },
];

const POSITIONS = ['CEO', 'CFO', 'CTO', 'Diretor Comercial', 'Gerente de TI', 'Head de Operações', 'Diretor de Marketing', 'VP de Vendas'];
const SOURCES = ['LinkedIn', 'Website', 'Indicação', 'Evento', 'Google Ads', 'Outbound', 'Webinar', 'Parceiro'];

function generatePhone(): string {
  const ddd = Math.floor(Math.random() * 80) + 11;
  const num1 = Math.floor(Math.random() * 9000) + 1000;
  const num2 = Math.floor(Math.random() * 9000) + 1000;
  return `(${ddd}) 9${num1}-${num2}`;
}

function generateEmail(name: string, company: string): string {
  const firstName = name.split(' ')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const companySlug = company.split(' ')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return `${firstName}@${companySlug}.com.br`;
}

function generateValue(segment: string): number {
  const ranges = {
    enterprise: { min: 500000, max: 5000000 },
    mid_market: { min: 100000, max: 800000 },
    smb: { min: 20000, max: 150000 },
    startup: { min: 10000, max: 80000 },
  };
  const range = ranges[segment as keyof typeof ranges] || ranges.smb;
  return Math.floor(Math.random() * (range.max - range.min)) + range.min;
}

function generateScore(): number {
  return Math.floor(Math.random() * 40) + 60;
}

function getPriority(score: number): 'low' | 'medium' | 'high' | 'hot' {
  if (score >= 90) return 'hot';
  if (score >= 75) return 'high';
  if (score >= 60) return 'medium';
  return 'low';
}

let dbInitialized = false;

async function ensureDbInitialized(): Promise<boolean> {
  if (dbInitialized) return true;
  const result = await initSandboxTables();
  dbInitialized = result;
  return result;
}

export const sandboxLeadsService = {
  async initializeSession(sessionId: string): Promise<SandboxLead[]> {
    const db = await getSandboxDb();
    if (!db) {
      console.warn('[Sandbox] PostgreSQL not available, using in-memory data');
      return this.generateDemoLeads(sessionId);
    }

    await ensureDbInitialized();

    try {
      const existingLeads = await db
        .select()
        .from(sandboxLeads)
        .where(eq(sandboxLeads.sessionId, sessionId));

      if (existingLeads && existingLeads.length > 0) {
        return existingLeads.map(this.mapDbLeadToLead);
      }

      const demoLeads = this.generateDemoLeads(sessionId);
      
      for (const lead of demoLeads) {
        await db.insert(sandboxLeads).values({
          sessionId: lead.session_id,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          company: lead.company,
          position: lead.position,
          segment: lead.segment,
          stage: lead.stage,
          value: String(lead.value),
          score: lead.score,
          priority: lead.priority,
          source: lead.source,
          notes: lead.notes,
        });
      }

      return demoLeads;
    } catch (error) {
      console.error('[Sandbox] Error initializing session:', error);
      return this.generateDemoLeads(sessionId);
    }
  },

  mapDbLeadToLead(dbLead: DBSandboxLead): SandboxLead {
    return {
      id: `lead_${dbLead.id}`,
      session_id: dbLead.sessionId,
      name: dbLead.name,
      email: dbLead.email || '',
      phone: dbLead.phone || '',
      company: dbLead.company || '',
      position: dbLead.position || '',
      segment: (dbLead.segment as SandboxLead['segment']) || 'smb',
      stage: (dbLead.stage as SandboxLead['stage']) || 'prospecting',
      value: parseFloat(dbLead.value || '0'),
      score: dbLead.score || 50,
      priority: (dbLead.priority as SandboxLead['priority']) || 'medium',
      source: dbLead.source || '',
      notes: dbLead.notes || '',
      created_at: dbLead.createdAt.toISOString(),
      updated_at: dbLead.updatedAt.toISOString(),
    };
  },

  generateDemoLeads(sessionId: string): SandboxLead[] {
    const stages: SandboxLead['stage'][] = ['prospecting', 'qualification', 'proposal', 'negotiation', 'closed_won'];
    const leads: SandboxLead[] = [];

    for (let i = 0; i < 15; i++) {
      const company = DEMO_COMPANIES[i % DEMO_COMPANIES.length];
      const person = DEMO_NAMES[i % DEMO_NAMES.length];
      const fullName = `${person.first} ${person.last}`;
      const score = generateScore();

      leads.push({
        id: `lead_${sessionId}_${i + 1}`,
        session_id: sessionId,
        name: fullName,
        email: generateEmail(fullName, company.name),
        phone: generatePhone(),
        company: company.name,
        position: POSITIONS[i % POSITIONS.length],
        segment: company.segment,
        stage: stages[i % stages.length],
        value: generateValue(company.segment),
        score,
        priority: getPriority(score),
        source: SOURCES[i % SOURCES.length],
        notes: '',
        created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        updated_at: new Date().toISOString(),
      });
    }

    return leads;
  },

  async getLeads(sessionId: string): Promise<SandboxLead[]> {
    const db = await getSandboxDb();
    if (!db) {
      return this.generateDemoLeads(sessionId);
    }

    try {
      const leads = await db
        .select()
        .from(sandboxLeads)
        .where(eq(sandboxLeads.sessionId, sessionId))
        .orderBy(desc(sandboxLeads.createdAt));

      if (leads.length === 0) {
        return this.initializeSession(sessionId);
      }

      return leads.map(this.mapDbLeadToLead);
    } catch (error) {
      console.error('[Sandbox] Error fetching leads:', error);
      return this.generateDemoLeads(sessionId);
    }
  },

  async createLead(sessionId: string, leadData: Partial<SandboxLead>): Promise<SandboxLead | null> {
    const db = await getSandboxDb();

    const newLead: SandboxLead = {
      id: `lead_${sessionId}_${Date.now()}`,
      session_id: sessionId,
      name: leadData.name || '',
      email: leadData.email || '',
      phone: leadData.phone || '',
      company: leadData.company || '',
      position: leadData.position || '',
      segment: leadData.segment || 'smb',
      stage: leadData.stage || 'prospecting',
      value: leadData.value || 0,
      score: leadData.score || 50,
      priority: leadData.priority || 'medium',
      source: leadData.source || 'Manual',
      notes: leadData.notes || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (!db) {
      return newLead;
    }

    try {
      await db.insert(sandboxLeads).values({
        sessionId: newLead.session_id,
        name: newLead.name,
        email: newLead.email,
        phone: newLead.phone,
        company: newLead.company,
        position: newLead.position,
        segment: newLead.segment,
        stage: newLead.stage,
        value: String(newLead.value),
        score: newLead.score,
        priority: newLead.priority,
        source: newLead.source,
        notes: newLead.notes,
      });

      return newLead;
    } catch (error) {
      console.error('[Sandbox] Error creating lead:', error);
      return newLead;
    }
  },

  async getLeadsByStage(sessionId: string): Promise<Record<string, SandboxLead[]>> {
    const leads = await this.getLeads(sessionId);
    const byStage: Record<string, SandboxLead[]> = {
      prospecting: [],
      qualification: [],
      proposal: [],
      negotiation: [],
      closed_won: [],
      closed_lost: [],
    };

    leads.forEach(lead => {
      if (byStage[lead.stage]) {
        byStage[lead.stage].push(lead);
      }
    });

    return byStage;
  },

  async getStats(sessionId: string): Promise<{
    totalLeads: number;
    totalValue: number;
    byStage: Record<string, { count: number; value: number }>;
    bySegment: Record<string, { count: number; value: number }>;
  }> {
    const leads = await this.getLeads(sessionId);
    
    const byStage: Record<string, { count: number; value: number }> = {};
    const bySegment: Record<string, { count: number; value: number }> = {};
    let totalValue = 0;

    leads.forEach(lead => {
      totalValue += lead.value;

      if (!byStage[lead.stage]) {
        byStage[lead.stage] = { count: 0, value: 0 };
      }
      byStage[lead.stage].count++;
      byStage[lead.stage].value += lead.value;

      if (!bySegment[lead.segment]) {
        bySegment[lead.segment] = { count: 0, value: 0 };
      }
      bySegment[lead.segment].count++;
      bySegment[lead.segment].value += lead.value;
    });

    return {
      totalLeads: leads.length,
      totalValue,
      byStage,
      bySegment,
    };
  },
};

export const sandboxActivitiesService = {
  async logActivity(
    sessionId: string,
    type: SandboxActivity['type'],
    description: string,
    leadId?: string,
    metadata?: Record<string, any>
  ): Promise<SandboxActivity | null> {
    const activity: SandboxActivity = {
      id: `activity_${sessionId}_${Date.now()}`,
      session_id: sessionId,
      lead_id: leadId || null,
      type,
      description,
      metadata: metadata || {},
      created_at: new Date().toISOString(),
    };

    const db = await getSandboxDb();
    if (!db) {
      return activity;
    }

    try {
      await db.insert(sandboxActivities).values({
        sessionId: activity.session_id,
        leadId: leadId ? parseInt(leadId.replace('lead_', '')) : null,
        type: activity.type,
        description: activity.description,
        metadata: JSON.stringify(activity.metadata),
      });

      return activity;
    } catch (error) {
      console.error('[Sandbox] Error logging activity:', error);
      return activity;
    }
  },

  async getActivities(sessionId: string, limit = 50): Promise<SandboxActivity[]> {
    const db = await getSandboxDb();
    if (!db) {
      return [];
    }

    try {
      const activities = await db
        .select()
        .from(sandboxActivities)
        .where(eq(sandboxActivities.sessionId, sessionId))
        .orderBy(desc(sandboxActivities.createdAt))
        .limit(limit);

      return activities.map((a): SandboxActivity => ({
        id: `activity_${a.id}`,
        session_id: a.sessionId,
        lead_id: a.leadId ? `lead_${a.leadId}` : null,
        type: a.type as SandboxActivity['type'],
        description: a.description,
        metadata: a.metadata ? JSON.parse(a.metadata) : {},
        created_at: a.createdAt.toISOString(),
      }));
    } catch (error) {
      console.error('[Sandbox] Error fetching activities:', error);
      return [];
    }
  },
};

export const sandboxDealsService = {
  async createDeal(sessionId: string, dealData: Partial<SandboxDeal>): Promise<SandboxDeal | null> {
    const newDeal: SandboxDeal = {
      id: `deal_${sessionId}_${Date.now()}`,
      session_id: sessionId,
      lead_id: dealData.lead_id || '',
      title: dealData.title || '',
      value: dealData.value || 0,
      stage: dealData.stage || 'discovery',
      probability: dealData.probability || 20,
      expected_close_date: dealData.expected_close_date || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      notes: dealData.notes || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const db = await getSandboxDb();
    if (!db) {
      return newDeal;
    }

    try {
      await db.insert(sandboxDeals).values({
        sessionId: newDeal.session_id,
        leadId: dealData.lead_id ? parseInt(dealData.lead_id.replace('lead_', '')) : null,
        title: newDeal.title,
        value: String(newDeal.value),
        stage: newDeal.stage,
        probability: newDeal.probability,
        expectedCloseDate: new Date(newDeal.expected_close_date),
        notes: newDeal.notes,
      });

      return newDeal;
    } catch (error) {
      console.error('[Sandbox] Error creating deal:', error);
      return newDeal;
    }
  },

  async getDeals(sessionId: string): Promise<SandboxDeal[]> {
    const db = await getSandboxDb();
    if (!db) {
      return [];
    }

    try {
      const deals = await db
        .select()
        .from(sandboxDeals)
        .where(eq(sandboxDeals.sessionId, sessionId))
        .orderBy(desc(sandboxDeals.createdAt));

      return deals.map((d): SandboxDeal => ({
        id: `deal_${d.id}`,
        session_id: d.sessionId,
        lead_id: d.leadId ? `lead_${d.leadId}` : '',
        title: d.title,
        value: parseFloat(d.value || '0'),
        stage: d.stage as SandboxDeal['stage'],
        probability: d.probability || 20,
        expected_close_date: d.expectedCloseDate?.toISOString() || '',
        notes: d.notes || '',
        created_at: d.createdAt.toISOString(),
        updated_at: d.updatedAt.toISOString(),
      }));
    } catch (error) {
      console.error('[Sandbox] Error fetching deals:', error);
      return [];
    }
  },
};

export default {
  leads: sandboxLeadsService,
  activities: sandboxActivitiesService,
  deals: sandboxDealsService,
};
