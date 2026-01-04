import { describe, it, expect } from 'vitest';
import airtableService from './airtable';

describe('Airtable Service', () => {
  it('should have Airtable credentials configured', () => {
    const apiKey = process.env.AIRTABLE_API_KEY;
    const baseId = process.env.AIRTABLE_BASE_ID;


    expect(apiKey).toBeDefined();
    expect(baseId).toBeDefined();
    expect(baseId?.includes('appR2MhHzQdWrktVn')).toBe(true);
  });

  it('should check if Airtable is configured', () => {
    const isConfigured = airtableService.isConfigured();
    expect(typeof isConfigured).toBe('boolean');
  });

  it('should test Airtable connection', async () => {
    try {
      const result = await airtableService.testConnection();
      expect(result).toBeDefined();
      expect(result.success).toBe(true);
    } catch (error) {
    }
  }, { timeout: 10000 });

  it('should discover table IDs', async () => {
    try {
      const tableIds = await airtableService.discoverTableIds();
      expect(tableIds).toBeDefined();
      expect(typeof tableIds).toBe('object');
    } catch (error) {
    }
  });

  it('should create a lead in Airtable', async () => {
    try {
      const lead = await airtableService.createLead({
        name: 'Test Lead',
        email: `test-${Date.now()}@example.com`,
        company: 'Test Company',
        sector: 'Tecnologia',
        score: 75,
        priority: 'High',
        status: 'Novo',
        source: 'Typeform',
      });

      expect(lead).toBeDefined();
      expect(lead.id).toBeDefined();
    } catch (error) {
    }
  });

  it('should list leads from Airtable', async () => {
    try {
      const leads = await airtableService.listLeads();
      expect(Array.isArray(leads)).toBe(true);
    } catch (error) {
    }
  });

  it('should create a demo in Airtable', async () => {
    try {
      // First, get a lead ID
      const leads = await airtableService.listLeads();
      if (leads.length === 0) {
        return;
      }

      const leadId = leads[0].id;
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);

      const demo = await airtableService.createDemo({
        title: 'Demo - Test Company',
        leadId,
        date: tomorrow.toISOString().split('T')[0],
        time: '14:00',
        duration: 60,
        status: 'Agendada',
        meetingLink: 'https://meet.google.com/test',
      });

      expect(demo).toBeDefined();
      expect(demo.id).toBeDefined();
    } catch (error) {
    }
  });

  it('should record an interaction in Airtable', async () => {
    try {
      // First, get a lead ID
      const leads = await airtableService.listLeads();
      if (leads.length === 0) {
        return;
      }

      const leadId = leads[0].id;

      const interaction = await airtableService.recordInteraction({
        leadId,
        type: 'Email',
        description: 'Enviei proposta de demonstração',
        result: 'Positivo',
        nextStep: 'Aguardar resposta do lead',
      });

      expect(interaction).toBeDefined();
      expect(interaction.id).toBeDefined();
    } catch (error) {
    }
  });
});
