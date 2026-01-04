/**
 * Export Router - Endpoints para exportar leads
 */

import { Router } from 'express';
import { exportLeadsToCSV, exportLeadsToPDF, calculateStats, type ExportLead } from '../services/export';
import { leadsService } from '../services/supabase';

const router = Router();

/**
 * GET /api/export/leads/csv
 * Exportar leads em CSV
 */
router.get('/leads/csv', async (req, res) => {
  try {
    const { priority, status, searchTerm } = req.query;

    // Buscar leads do Supabase
    let leads = await leadsService.listLeads();

    // Filtrar por prioridade
    if (priority && priority !== 'all') {
      leads = leads.filter((l) => l.priority === priority);
    }

    // Filtrar por status
    if (status && status !== 'all') {
      leads = leads.filter((l) => l.status === status);
    }

    // Filtrar por busca
    if (searchTerm) {
      const term = (searchTerm as string).toLowerCase();
      leads = leads.filter(
        (l) =>
          l.name.toLowerCase().includes(term) ||
          l.email.toLowerCase().includes(term) ||
          l.company?.toLowerCase().includes(term)
      );
    }

    // Converter para ExportLead
    const exportLeads: ExportLead[] = leads.map((l) => ({
      id: l.id,
      name: l.name,
      email: l.email,
      company: l.company || '',
      industry: l.industry || '',
      score: l.score || 0,
      priority: l.priority || 'low',
      status: l.status || 'new',
      createdAt: new Date(l.created_at).toLocaleDateString('pt-BR'),
      notes: l.notes || '',
    }));

    // Gerar CSV
    const csv = exportLeadsToCSV(exportLeads);

    // Enviar como arquivo
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="leads-${Date.now()}.csv"`);
    res.send(csv);
  } catch (error) {
    console.error('Export CSV error:', error);
    res.status(500).json({ error: 'Failed to export CSV' });
  }
});

/**
 * GET /api/export/leads/pdf
 * Exportar leads em PDF
 */
router.get('/leads/pdf', async (req, res) => {
  try {
    const { priority, status, searchTerm } = req.query;

    // Buscar leads do Supabase
    let leads = await leadsService.listLeads();

    // Filtrar por prioridade
    if (priority && priority !== 'all') {
      leads = leads.filter((l) => l.priority === priority);
    }

    // Filtrar por status
    if (status && status !== 'all') {
      leads = leads.filter((l) => l.status === status);
    }

    // Filtrar por busca
    if (searchTerm) {
      const term = (searchTerm as string).toLowerCase();
      leads = leads.filter(
        (l) =>
          l.name.toLowerCase().includes(term) ||
          l.email.toLowerCase().includes(term) ||
          l.company?.toLowerCase().includes(term)
      );
    }

    // Converter para ExportLead
    const exportLeads: ExportLead[] = leads.map((l) => ({
      id: l.id,
      name: l.name,
      email: l.email,
      company: l.company || '',
      industry: l.industry || '',
      score: l.score || 0,
      priority: l.priority || 'low',
      status: l.status || 'new',
      createdAt: new Date(l.created_at).toLocaleDateString('pt-BR'),
      notes: l.notes || '',
    }));

    // Calcular estatísticas
    const stats = calculateStats(exportLeads);

    // Gerar PDF
    const pdfBuffer = await exportLeadsToPDF(exportLeads, stats);

    // Enviar como arquivo
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="leads-${Date.now()}.pdf"`);
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Export PDF error:', error);
    res.status(500).json({ error: 'Failed to export PDF' });
  }
});

/**
 * GET /api/export/stats
 * Obter estatísticas dos leads
 */
router.get('/stats', async (req, res) => {
  try {
    const { priority, status } = req.query;

    // Buscar leads do Supabase
    let leads = await leadsService.listLeads();

    // Filtrar por prioridade
    if (priority && priority !== 'all') {
      leads = leads.filter((l) => l.priority === priority);
    }

    // Filtrar por status
    if (status && status !== 'all') {
      leads = leads.filter((l) => l.status === status);
    }

    // Converter para ExportLead
    const exportLeads: ExportLead[] = leads.map((l) => ({
      id: l.id,
      name: l.name,
      email: l.email,
      company: l.company || '',
      industry: l.industry || '',
      score: l.score || 0,
      priority: l.priority || 'low',
      status: l.status || 'new',
      createdAt: new Date(l.created_at).toLocaleDateString('pt-BR'),
      notes: l.notes || '',
    }));

    // Calcular estatísticas
    const stats = calculateStats(exportLeads);

    res.json(stats);
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Failed to get stats' });
  }
});

export default router;
