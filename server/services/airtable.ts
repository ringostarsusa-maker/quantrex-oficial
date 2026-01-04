/**
 * Airtable Service
 * Integração com Airtable para gerenciar leads, demonstrações e interações
 */

const AIRTABLE_API_URL = 'https://api.airtable.com/v0';
const apiKey = process.env.AIRTABLE_API_KEY || '';
const baseId = process.env.AIRTABLE_BASE_ID || '';

if (!apiKey || !baseId) {
}

/**
 * Fazer requisição para Airtable API
 */
async function makeRequest(
  method: string,
  endpoint: string,
  body?: any
) {
  try {
    const url = `${AIRTABLE_API_URL}/${baseId}/${endpoint}`;
    const options: RequestInit = {
      method,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Airtable API error: ${error.error?.message || response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Airtable request error:', error);
    throw error;
  }
}

/**
 * Airtable Service
 */
export const airtableService = {
  /**
   * Descobrir IDs das tabelas automaticamente
   */
  async discoverTableIds() {
    try {
      const response = await makeRequest('GET', '');
      const tables = response.tables || [];

      const tableIds: Record<string, string> = {};
      tables.forEach((table: any) => {
        tableIds[table.name] = table.id;
      });

      return tableIds;
    } catch (error) {
      console.error('Error discovering table IDs:', error);
      throw error;
    }
  },

  /**
   * Criar novo lead no Airtable
   */
  async createLead(leadData: {
    name: string;
    email: string;
    company: string;
    sector?: string;
    score?: number;
    priority?: string;
    status?: string;
    notes?: string;
    timeWasted?: number;
    moneyLost?: number;
    wantReduceHeadcount?: boolean;
    mainChallenge?: string;
    source?: string;
  }) {
    try {
      const response = await makeRequest('POST', 'LEADS', {
        fields: {
          Name: leadData.name,
          Email: leadData.email,
          Company: leadData.company,
          Sector: leadData.sector || 'Outro',
          Score: leadData.score || 50,
          Priority: leadData.priority || 'Low',
          Status: leadData.status || 'Novo',
          Notes: leadData.notes || '',
          'Time Wasted': leadData.timeWasted || 0,
          'Money Lost': leadData.moneyLost || 0,
          'Want Reduce Headcount': leadData.wantReduceHeadcount || false,
          'Main Challenge': leadData.mainChallenge || '',
          Source: leadData.source || 'Outro',
        },
      });

      return response;
    } catch (error) {
      console.error('Error creating lead in Airtable:', error);
      throw error;
    }
  },

  /**
   * Atualizar lead no Airtable
   */
  async updateLead(recordId: string, updates: Record<string, any>) {
    try {
      const response = await makeRequest('PATCH', `LEADS/${recordId}`, {
        fields: updates,
      });

      return response;
    } catch (error) {
      console.error('Error updating lead in Airtable:', error);
      throw error;
    }
  },

  /**
   * Listar leads do Airtable
   */
  async listLeads(filterFormula?: string) {
    try {
      let endpoint = 'LEADS';
      if (filterFormula) {
        endpoint += `?filterByFormula=${encodeURIComponent(filterFormula)}`;
      }

      const response = await makeRequest('GET', endpoint);
      return response.records || [];
    } catch (error) {
      console.error('Error listing leads from Airtable:', error);
      throw error;
    }
  },

  /**
   * Criar demonstração no Airtable
   */
  async createDemo(demoData: {
    title: string;
    leadId: string;
    date: string;
    time: string;
    duration: number;
    status: string;
    meetingLink?: string;
    notes?: string;
  }) {
    try {
      const response = await makeRequest('POST', 'DEMONSTRATIONS', {
        fields: {
          Title: demoData.title,
          Lead: [demoData.leadId],
          Date: demoData.date,
          Time: demoData.time,
          Duration: demoData.duration,
          Status: demoData.status,
          'Meeting Link': demoData.meetingLink || '',
          Notes: demoData.notes || '',
        },
      });

      return response;
    } catch (error) {
      console.error('Error creating demo in Airtable:', error);
      throw error;
    }
  },

  /**
   * Registrar interação no Airtable
   */
  async recordInteraction(interactionData: {
    leadId: string;
    type: string;
    description: string;
    result?: string;
    nextStep?: string;
  }) {
    try {
      const response = await makeRequest('POST', 'INTERACTIONS', {
        fields: {
          Lead: [interactionData.leadId],
          Type: interactionData.type,
          Description: interactionData.description,
          Result: interactionData.result || 'Neutro',
          'Next Step': interactionData.nextStep || '',
        },
      });

      return response;
    } catch (error) {
      console.error('Error recording interaction in Airtable:', error);
      throw error;
    }
  },

  /**
   * Verificar se credenciais estão configuradas
   */
  isConfigured(): boolean {
    return !!(apiKey && baseId);
  },

  /**
   * Testar conexão com Airtable
   */
  async testConnection() {
    try {
      const response = await makeRequest('GET', '');
      return { success: true, tables: response.tables?.length || 0 };
    } catch (error) {
      console.error('❌ Airtable connection failed:', error);
      return { success: false, error: String(error) };
    }
  },
};

export default airtableService;
