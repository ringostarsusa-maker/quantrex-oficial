/**
 * Airtable Sync Router
 * Endpoints para sincronizar dados entre Supabase e Airtable
 */

import { Router } from 'express';
import { leadsService } from '../services/supabase';
import airtableService from '../services/airtable';

const router = Router();

/**
 * POST /api/airtable/sync/leads
 * Sincronizar leads do Supabase para Airtable
 */
router.post('/sync/leads', async (req, res) => {
  try {

    // Buscar todos os leads do Supabase
    const leads = await leadsService.listLeads();

    if (!leads || leads.length === 0) {
      return res.json({ success: true, synced: 0, message: 'No leads to sync' });
    }

    let synced = 0;
    const errors: string[] = [];

    // Sincronizar cada lead para Airtable
    for (const lead of leads) {
      try {
        await airtableService.createLead({
          name: lead.name,
          email: lead.email,
          company: lead.company || '',
          sector: lead.industry || 'Outro',
          score: lead.score || 50,
          priority: lead.priority || 'Low',
          status: lead.status || 'Novo',
          notes: lead.notes || '',
          timeWasted: lead.time_wasted || 0,
          moneyLost: lead.money_lost || 0,
          wantReduceHeadcount: lead.want_reduce_headcount || false,
          mainChallenge: lead.main_challenge || '',
          source: lead.source || 'Supabase',
        });
        synced++;
      } catch (error) {
        errors.push(`Failed to sync lead ${lead.email}: ${String(error)}`);
      }
    }

    res.json({
      success: true,
      synced,
      total: leads.length,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error('Error syncing leads:', error);
    res.status(500).json({ error: 'Failed to sync leads' });
  }
});

/**
 * POST /api/airtable/sync/lead/:leadId
 * Sincronizar um lead específico para Airtable
 */
router.post('/sync/lead/:leadId', async (req, res) => {
  try {
    const { leadId } = req.params;

    // Buscar lead do Supabase
    const lead = await leadsService.getLeadById(leadId);

    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    // Sincronizar para Airtable
    const result = await airtableService.createLead({
      name: lead.name,
      email: lead.email,
      company: lead.company || '',
      sector: lead.industry || 'Outro',
      score: lead.score || 50,
      priority: lead.priority || 'Low',
      status: lead.status || 'Novo',
      notes: lead.notes || '',
      timeWasted: lead.time_wasted || 0,
      moneyLost: lead.money_lost || 0,
      wantReduceHeadcount: lead.want_reduce_headcount || false,
      mainChallenge: lead.main_challenge || '',
      source: lead.source || 'Supabase',
    });

    res.json({
      success: true,
      lead_id: leadId,
      airtable_id: result.id,
    });
  } catch (error) {
    console.error('Error syncing lead:', error);
    res.status(500).json({ error: 'Failed to sync lead' });
  }
});

/**
 * POST /api/airtable/sync/interaction/:leadId
 * Sincronizar interação para Airtable
 */
router.post('/sync/interaction/:leadId', async (req, res) => {
  try {
    const { leadId } = req.params;
    const { type, description, result, nextStep } = req.body;

    if (!type || !description) {
      return res.status(400).json({ error: 'Type and description are required' });
    }

    // Registrar interação no Airtable
    const interaction = await airtableService.recordInteraction({
      leadId,
      type,
      description,
      result,
      nextStep,
    });

    res.json({
      success: true,
      interaction_id: interaction.id,
    });
  } catch (error) {
    console.error('Error syncing interaction:', error);
    res.status(500).json({ error: 'Failed to sync interaction' });
  }
});

/**
 * POST /api/airtable/sync/demo
 * Sincronizar demonstração para Airtable
 */
router.post('/sync/demo', async (req, res) => {
  try {
    const { leadId, title, date, time, duration, status, meetingLink, notes } = req.body;

    if (!leadId || !title || !date) {
      return res.status(400).json({
        error: 'leadId, title, and date are required',
      });
    }

    // Criar demo no Airtable
    const demo = await airtableService.createDemo({
      title,
      leadId,
      date,
      time: time || '14:00',
      duration: duration || 60,
      status: status || 'Agendada',
      meetingLink,
      notes,
    });

    res.json({
      success: true,
      demo_id: demo.id,
    });
  } catch (error) {
    console.error('Error syncing demo:', error);
    res.status(500).json({ error: 'Failed to sync demo' });
  }
});

/**
 * GET /api/airtable/status
 * Verificar status da sincronização
 */
router.get('/status', async (req, res) => {
  try {
    const isConfigured = airtableService.isConfigured();
    const connection = await airtableService.testConnection();

    res.json({
      configured: isConfigured,
      connected: connection.success,
      tables: connection.tables,
      message: connection.success
        ? 'Airtable is connected and ready'
        : 'Airtable connection failed',
    });
  } catch (error) {
    console.error('Error checking status:', error);
    res.status(500).json({ error: 'Failed to check status' });
  }
});

/**
 * GET /api/airtable/leads
 * Listar leads do Airtable
 */
router.get('/leads', async (req, res) => {
  try {
    const leads = await airtableService.listLeads();

    res.json({
      success: true,
      count: leads.length,
      leads: leads.map((lead: any) => ({
        id: lead.id,
        name: lead.fields.Name,
        email: lead.fields.Email,
        company: lead.fields.Company,
        score: lead.fields.Score,
        priority: lead.fields.Priority,
        status: lead.fields.Status,
      })),
    });
  } catch (error) {
    console.error('Error listing Airtable leads:', error);
    res.status(500).json({ error: 'Failed to list leads' });
  }
});

export default router;
