import { Router, Request, Response } from "express";
import { demoContacts, demoContactStats } from "../../shared/demo-data/contacts";
import { demoEmails, demoEmailStats } from "../../shared/demo-data/emails";
import { demoCalendarEvents, demoCalendarStats } from "../../shared/demo-data/calendar";
import { demoMetrics, demoFunnelData, demoRevenueBySource, demoInsights } from "../../shared/demo-data/metrics";
import { DEMO_INTEGRATIONS, DEMO_NOTIFICATIONS, DEMO_CALL_SCENARIOS, DEMO_USER } from "../../shared/demo-data";
import { demoCalls, getCallStats, getCallsWithRecordings, getRecentCalls } from "../../shared/demo-data/calls";
import { demoTransactions, demoInvoices, demoFinancialMetrics, getFinancialSummary, getOverdueInvoices } from "../../shared/demo-data/financial";
import { demoActivities, getRecentActivities, getActivitiesWithRecordings } from "../../shared/demo-data/activity-feed";
import { demoSimulationDays, getSimulationSummary, getDayActivities } from "../../shared/demo-data/simulation";
import { getSandboxOliver, clearSandboxSession } from "../services/sandbox-oliver";
import { sandboxLeadsService, sandboxActivitiesService, sandboxDealsService } from "../services/sandbox-leads";

const router = Router();

router.get("/status", (_req: Request, res: Response) => {
  res.json({
    success: true,
    demoMode: true,
    message: "Demo mode is active. All data is simulated.",
    user: DEMO_USER,
  });
});

router.get("/contacts", (_req: Request, res: Response) => {
  res.json({
    success: true,
    contacts: demoContacts,
    stats: demoContactStats,
  });
});

router.get("/leads", (_req: Request, res: Response) => {
  res.json({
    success: true,
    leads: demoContacts,
    stats: demoContactStats,
  });
});

router.get("/contacts/:id", (req: Request, res: Response) => {
  const contact = demoContacts.find(c => c.id === req.params.id);
  if (!contact) {
    return res.status(404).json({ success: false, error: "Contact not found" });
  }
  res.json({ success: true, contact });
});

router.get("/emails", (_req: Request, res: Response) => {
  res.json({
    success: true,
    emails: demoEmails,
    stats: demoEmailStats,
  });
});

router.get("/calendar", (_req: Request, res: Response) => {
  res.json({
    success: true,
    events: demoCalendarEvents,
    stats: demoCalendarStats,
  });
});

router.get("/metrics", (_req: Request, res: Response) => {
  res.json({
    success: true,
    metrics: demoMetrics,
    funnel: demoFunnelData,
    revenueBySource: demoRevenueBySource,
    insights: demoInsights,
  });
});

router.get("/integrations", (_req: Request, res: Response) => {
  res.json({
    success: true,
    integrations: DEMO_INTEGRATIONS,
  });
});

router.get("/notifications", (_req: Request, res: Response) => {
  res.json({
    success: true,
    notifications: DEMO_NOTIFICATIONS,
  });
});

router.get("/call-scenarios", (_req: Request, res: Response) => {
  res.json({
    success: true,
    scenarios: DEMO_CALL_SCENARIOS,
  });
});

router.post("/simulate/call", (req: Request, res: Response) => {
  const { scenarioId, response } = req.body;
  const scenario = DEMO_CALL_SCENARIOS.find(s => s.id === scenarioId);
  
  if (!scenario) {
    return res.status(404).json({ success: false, error: "Scenario not found" });
  }

  const outcomes: Record<string, string> = {
    'Positivo - Agendar fechamento': 'Parabens! Reuniao de fechamento agendada para amanha.',
    'Precisa mais tempo': 'Ok, follow-up agendado para proxima semana.',
    'Comparando concorrentes': 'Enviando case studies e comparativo de precos.',
    'Vai pagar hoje': 'Otimo! Enviando boleto atualizado por email.',
    'Pede prazo': 'Prazo estendido em 5 dias. Lembrete automatico configurado.',
    'Problema financeiro': 'Oferecendo plano de parcelamento. Gerente notificado.',
    'Problema resolvido': 'Ticket fechado. NPS enviado para o cliente.',
    'Precisa escalar': 'Chamado escalado para equipe de engenharia.',
    'Agendar visita tecnica': 'Visita agendada para quinta-feira.',
  };

  res.json({
    success: true,
    scenario: scenario.type,
    response,
    outcome: outcomes[response] || 'Acao registrada no CRM.',
    nextSteps: 'Atualizando historico do contato...',
  });
});

router.post("/simulate/email", (req: Request, res: Response) => {
  const { to, subject, body } = req.body;
  
  res.json({
    success: true,
    message: "Email simulado enviado com sucesso!",
    details: {
      to,
      subject,
      sentAt: new Date().toISOString(),
      trackingEnabled: true,
      demoMode: true,
    },
  });
});

router.post("/simulate/payment", (req: Request, res: Response) => {
  const { amount, customerId } = req.body;
  
  res.json({
    success: true,
    message: "Pagamento simulado processado!",
    transaction: {
      id: `demo-tx-${Date.now()}`,
      amount,
      customerId,
      status: "completed",
      testMode: true,
      processedAt: new Date().toISOString(),
    },
  });
});

router.post("/simulate/lead", (req: Request, res: Response) => {
  const { source, email, name } = req.body;
  
  res.json({
    success: true,
    message: "Lead simulado criado!",
    lead: {
      id: `demo-lead-${Date.now()}`,
      name: name || "Lead Demo",
      email: email || "lead@demo.quantrex.ai",
      source: source || "Demo Form",
      createdAt: new Date().toISOString(),
      score: Math.floor(Math.random() * 100),
    },
  });
});

router.get("/calls", (_req: Request, res: Response) => {
  res.json({
    success: true,
    calls: demoCalls,
    stats: getCallStats(),
  });
});

router.get("/calls/recordings", (_req: Request, res: Response) => {
  res.json({
    success: true,
    calls: getCallsWithRecordings(),
  });
});

router.get("/calls/recent", (req: Request, res: Response) => {
  const count = parseInt(req.query.count as string) || 5;
  res.json({
    success: true,
    calls: getRecentCalls(count),
  });
});

router.get("/calls/:id", (req: Request, res: Response) => {
  const call = demoCalls.find(c => c.id === req.params.id);
  if (!call) {
    return res.status(404).json({ success: false, error: "Call not found" });
  }
  res.json({ success: true, call });
});

router.get("/financial", (_req: Request, res: Response) => {
  res.json({
    success: true,
    metrics: demoFinancialMetrics,
    summary: getFinancialSummary(),
  });
});

router.get("/financial/transactions", (_req: Request, res: Response) => {
  res.json({
    success: true,
    transactions: demoTransactions,
  });
});

router.get("/financial/invoices", (_req: Request, res: Response) => {
  res.json({
    success: true,
    invoices: demoInvoices,
    overdue: getOverdueInvoices(),
  });
});

router.get("/activity-feed", (req: Request, res: Response) => {
  const count = parseInt(req.query.count as string) || 10;
  res.json({
    success: true,
    activities: getRecentActivities(count),
    withRecordings: getActivitiesWithRecordings(),
  });
});

router.get("/activity-feed/all", (_req: Request, res: Response) => {
  res.json({
    success: true,
    activities: demoActivities,
  });
});

router.get("/simulation", (_req: Request, res: Response) => {
  res.json({
    success: true,
    days: demoSimulationDays,
    summary: getSimulationSummary(),
  });
});

router.get("/simulation/day/:day", (req: Request, res: Response) => {
  const day = parseInt(req.params.day);
  if (day < 1 || day > 7) {
    return res.status(400).json({ success: false, error: "Day must be between 1 and 7" });
  }
  
  const simDay = demoSimulationDays.find(d => d.day === day);
  res.json({
    success: true,
    day: simDay,
    activities: getDayActivities(day),
  });
});

router.get("/simulation/summary", (_req: Request, res: Response) => {
  res.json({
    success: true,
    summary: getSimulationSummary(),
  });
});

router.post("/oliver/chat", async (req: Request, res: Response) => {
  try {
    const { message, sessionId } = req.body;
    const language = (req.headers['x-user-language'] as 'pt' | 'en' | 'es') || 'pt';
    
    if (!message) {
      return res.status(400).json({ success: false, error: "Message is required" });
    }
    
    const sandboxSession = getSandboxOliver(sessionId || 'default');
    const response = await sandboxSession.chat(message, language);
    
    res.json({
      success: true,
      response: response.text,
      sources: response.sources,
      confidence: response.confidence,
      isDemo: true,
      interactionsRemaining: response.interactionsRemaining,
      demoBadge: "MODO SIMULACAO - Dados Ficticios",
    });
  } catch (error) {
    console.error("Sandbox Oliver error:", error);
    res.status(500).json({ success: false, error: "Error processing request" });
  }
});

router.post("/oliver/clear", (req: Request, res: Response) => {
  const { sessionId } = req.body;
  clearSandboxSession(sessionId || 'default');
  res.json({ success: true, message: "Session cleared" });
});

router.get("/oliver/status", (req: Request, res: Response) => {
  const sessionId = (req.query.sessionId as string) || 'default';
  const sandboxSession = getSandboxOliver(sessionId);
  
  res.json({
    success: true,
    isDemo: true,
    interactionsUsed: sandboxSession.getInteractionCount(),
    interactionsRemaining: sandboxSession.getInteractionsRemaining(),
    maxInteractions: 15,
  });
});

router.get("/sandbox/leads", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || 'default';
    const leads = await sandboxLeadsService.getLeads(sessionId);
    
    if (leads.length === 0) {
      const initializedLeads = await sandboxLeadsService.initializeSession(sessionId);
      return res.json({ success: true, leads: initializedLeads });
    }
    
    res.json({ success: true, leads });
  } catch (error) {
    console.error("Error fetching sandbox leads:", error);
    res.status(500).json({ success: false, error: "Failed to fetch leads" });
  }
});

router.get("/sandbox/leads/by-stage", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || 'default';
    const leadsByStage = await sandboxLeadsService.getLeadsByStage(sessionId);
    res.json({ success: true, pipeline: leadsByStage });
  } catch (error) {
    console.error("Error fetching leads by stage:", error);
    res.status(500).json({ success: false, error: "Failed to fetch pipeline" });
  }
});

router.get("/sandbox/leads/stats", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || 'default';
    const stats = await sandboxLeadsService.getStats(sessionId);
    res.json({ success: true, stats });
  } catch (error) {
    console.error("Error fetching lead stats:", error);
    res.status(500).json({ success: false, error: "Failed to fetch stats" });
  }
});

router.post("/sandbox/leads", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || req.body.sessionId || 'default';
    const leadData = req.body;
    
    const lead = await sandboxLeadsService.createLead(sessionId, leadData);
    
    if (lead) {
      await sandboxActivitiesService.logActivity(
        sessionId,
        'deal_created',
        `Novo lead criado: ${lead.name} (${lead.company})`,
        lead.id
      );
    }
    
    res.json({ success: true, lead });
  } catch (error) {
    console.error("Error creating sandbox lead:", error);
    res.status(500).json({ success: false, error: "Failed to create lead" });
  }
});

router.put("/sandbox/leads/:leadId", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || req.body.sessionId || 'default';
    const { leadId } = req.params;
    const updates = req.body;
    
    const lead = await sandboxLeadsService.updateLead(sessionId, leadId, updates);
    res.json({ success: true, lead });
  } catch (error) {
    console.error("Error updating sandbox lead:", error);
    res.status(500).json({ success: false, error: "Failed to update lead" });
  }
});

router.put("/sandbox/leads/:leadId/stage", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || req.body.sessionId || 'default';
    const { leadId } = req.params;
    const { stage } = req.body;
    
    const lead = await sandboxLeadsService.updateLeadStage(sessionId, leadId, stage);
    
    if (lead) {
      await sandboxActivitiesService.logActivity(
        sessionId,
        'stage_change',
        `Lead ${lead.name} movido para ${stage}`,
        lead.id,
        { from: req.body.previousStage, to: stage }
      );
    }
    
    res.json({ success: true, lead });
  } catch (error) {
    console.error("Error updating lead stage:", error);
    res.status(500).json({ success: false, error: "Failed to update stage" });
  }
});

router.delete("/sandbox/leads/:leadId", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || 'default';
    const { leadId } = req.params;
    
    const success = await sandboxLeadsService.deleteLead(sessionId, leadId);
    res.json({ success });
  } catch (error) {
    console.error("Error deleting sandbox lead:", error);
    res.status(500).json({ success: false, error: "Failed to delete lead" });
  }
});

router.get("/sandbox/activities", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || 'default';
    const limit = parseInt(req.query.limit as string) || 50;
    
    const activities = await sandboxActivitiesService.getActivities(sessionId, limit);
    res.json({ success: true, activities });
  } catch (error) {
    console.error("Error fetching sandbox activities:", error);
    res.status(500).json({ success: false, error: "Failed to fetch activities" });
  }
});

router.post("/sandbox/activities", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || req.body.sessionId || 'default';
    const { type, description, leadId, metadata } = req.body;
    
    const activity = await sandboxActivitiesService.logActivity(
      sessionId,
      type,
      description,
      leadId,
      metadata
    );
    
    res.json({ success: true, activity });
  } catch (error) {
    console.error("Error creating sandbox activity:", error);
    res.status(500).json({ success: false, error: "Failed to log activity" });
  }
});

router.get("/sandbox/deals", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || 'default';
    const deals = await sandboxDealsService.getDeals(sessionId);
    res.json({ success: true, deals });
  } catch (error) {
    console.error("Error fetching sandbox deals:", error);
    res.status(500).json({ success: false, error: "Failed to fetch deals" });
  }
});

router.post("/sandbox/deals", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || req.body.sessionId || 'default';
    const dealData = req.body;
    
    const deal = await sandboxDealsService.createDeal(sessionId, dealData);
    res.json({ success: true, deal });
  } catch (error) {
    console.error("Error creating sandbox deal:", error);
    res.status(500).json({ success: false, error: "Failed to create deal" });
  }
});

router.put("/sandbox/deals/:dealId/stage", async (req: Request, res: Response) => {
  try {
    const sessionId = (req.query.sessionId as string) || req.body.sessionId || 'default';
    const { dealId } = req.params;
    const { stage, probability } = req.body;
    
    const deal = await sandboxDealsService.updateDealStage(sessionId, dealId, stage, probability);
    res.json({ success: true, deal });
  } catch (error) {
    console.error("Error updating deal stage:", error);
    res.status(500).json({ success: false, error: "Failed to update deal" });
  }
});

router.post("/sandbox/init", async (req: Request, res: Response) => {
  try {
    const sessionId = req.body.sessionId || `session_${Date.now()}`;
    const leads = await sandboxLeadsService.initializeSession(sessionId);
    
    res.json({ 
      success: true, 
      sessionId,
      leads,
      message: "Sandbox initialized with demo data" 
    });
  } catch (error) {
    console.error("Error initializing sandbox:", error);
    res.status(500).json({ success: false, error: "Failed to initialize sandbox" });
  }
});

export default router;
