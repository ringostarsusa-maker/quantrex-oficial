import { Router, Request, Response } from 'express';
import { sendLeadConfirmationEmail, sendAdminNotificationEmail } from '../services/email';

const router = Router();

/**
 * POST /api/leads/qualify
 * Qualificar um novo lead e enviar email de confirmação
 */
router.post('/qualify', async (req: Request, res: Response) => {
  try {
    const {
      email,
      name,
      company,
      industry,
      mainChallenge,
      timeWasted,
      moneyLost,
      employeeCount,
      wantReduceHeadcount,
      score,
      priority,
    } = req.body;

    // Validar dados obrigatórios
    if (!email || !name) {
      return res.status(400).json({ error: 'Email e nome são obrigatórios' });
    }

    // Enviar email de confirmação para o lead
    await sendLeadConfirmationEmail(email, name, score, priority);

    // Enviar notificação para admin
    await sendAdminNotificationEmail(name, email, score, priority, industry);

    // Retornar sucesso
    res.json({
      success: true,
      message: 'Lead qualificado com sucesso',
      data: {
        email,
        name,
        company,
        score,
        priority,
      },
    });
  } catch (error) {
    console.error('❌ Erro ao qualificar lead:', error);
    res.status(500).json({
      error: 'Erro ao qualificar lead',
      message: error instanceof Error ? error.message : 'Erro desconhecido',
    });
  }
});

export default router;
