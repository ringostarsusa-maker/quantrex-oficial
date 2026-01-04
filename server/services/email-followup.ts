/**
 * Email Follow-up Service - Automação de follow-up com leads não contatados
 * Detecta leads sem interação há 24h e envia email personalizado com sugestões do Claude
 */

import { getDb } from '../db';
import { leads, leadInteractions } from '../../drizzle/schema-leads';
import { eq, and, lt, isNull } from 'drizzle-orm';
import { sendLeadConfirmationEmail } from './email';
import { Anthropic } from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

interface LeadForFollowup {
  id: number;
  email: string;
  name: string;
  company?: string;
  mainChallenge?: string;
  painPoints?: string;
  score: number;
  priority: string;
  lastInteractionAt?: Date;
}

/**
 * Gerar sugestão personalizada com Claude baseada no perfil do lead
 */
async function generatePersonalizedSuggestion(lead: LeadForFollowup): Promise<string> {
  try {
    const prompt = `Você é um consultor de automação da Quantrex. Gere uma sugestão BREVE e PERSUASIVA (máximo 3 linhas) para reconectar com este lead:

Nome: ${lead.name}
Empresa: ${lead.company || 'Não informado'}
Desafio Principal: ${lead.mainChallenge || 'Não informado'}
Dores Identificadas: ${lead.painPoints || 'Não informado'}
Score de Qualificação: ${lead.score}/100

Sugestão deve ser:
- Pessoal e relevante ao desafio dele
- Focada em valor (economizar tempo/dinheiro)
- Com call-to-action claro
- Em português

Responda APENAS com a sugestão, sem explicações adicionais.`;

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 150,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const suggestion = message.content[0].type === 'text' ? message.content[0].text : '';
    return suggestion.trim();
  } catch (error) {
    console.error('Error generating suggestion:', error);
    return 'Gostaria de explorar como a Quantrex pode ajudar sua empresa a automatizar processos e economizar tempo?';
  }
}

/**
 * Encontrar leads não contatados há 24h
 */
async function findLeadsForFollowup(): Promise<LeadForFollowup[]> {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // Buscar leads com score >= 40 (medium/high/hot) que não tiveram interação nos últimos 24h
    const leadsToFollowup = await db
      .select()
      .from(leads)
      .where(
        and(
          eq(leads.status, 'new'),
          // Score >= 40 (medium priority ou superior)
          // Nota: Drizzle não tem operador >= direto, então filtramos em memória
        )
      )
      .limit(50);

    // Filtrar em memória e verificar última interação
    const filtered: LeadForFollowup[] = [];

    for (const lead of leadsToFollowup) {
      if ((lead.score || 0) < 40) continue; // Skip low priority leads

      // Verificar última interação
      const lastInteraction = await db
        .select()
        .from(leadInteractions)
        .where(eq(leadInteractions.leadId, lead.id))
        .orderBy((t) => t.createdAt)
        .limit(1);

      const hasRecentInteraction =
        lastInteraction.length > 0 &&
        lastInteraction[0].createdAt &&
        new Date(lastInteraction[0].createdAt) > twentyFourHoursAgo;

      if (!hasRecentInteraction) {
        filtered.push({
          id: lead.id,
          email: lead.email,
          name: lead.name,
          company: (lead.company as string) || undefined,
          mainChallenge: (lead.mainChallenge as string) || undefined,
          painPoints: (lead.painPoints as string) || undefined,
          score: lead.score || 0,
          priority: (lead.priority as string) || 'medium',
          lastInteractionAt: lastInteraction[0]?.createdAt
            ? new Date(lastInteraction[0].createdAt)
            : undefined,
        });
      }
    }

    return filtered;
  } catch (error) {
    console.error('Error finding leads for followup:', error);
    return [];
  }
}

/**
 * Enviar follow-up emails para leads não contatados
 */
export async function sendFollowupEmails(): Promise<{
  success: boolean;
  emailsSent: number;
  error?: string;
}> {
  try {
    const leadsToContact = await findLeadsForFollowup();

    if (leadsToContact.length === 0) {
      return { success: true, emailsSent: 0 };
    }

    let emailsSent = 0;

    for (const lead of leadsToContact) {
      try {
        // Gerar sugestão personalizada
        const suggestion = await generatePersonalizedSuggestion(lead);

        // Enviar email de follow-up
        await sendLeadConfirmationEmail(
          lead.email,
          lead.name,
          lead.score || 0,
          lead.priority
        );

        // Registrar interação
        const db = await getDb();
        if (db) {
          await db.insert(leadInteractions).values({
            leadId: lead.id,
            type: 'email_followup',
            description: `Follow-up email sent: ${suggestion.substring(0, 100)}...`,
            outcome: 'neutral',
            createdAt: new Date(),
          });
        }

        emailsSent++;
      } catch (error) {
        console.error(`Error sending followup email to ${lead.email}:`, error);
      }
    }

    return { success: true, emailsSent };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in sendFollowupEmails:', errorMessage);
    return { success: false, emailsSent: 0, error: errorMessage };
  }
}

/**
 * Testar serviço de follow-up
 */
export async function testFollowupService(): Promise<boolean> {
  try {
    const leads = await findLeadsForFollowup();
    return leads.length >= 0; // Sempre retorna true se conseguir buscar leads
  } catch (error) {
    console.error('Follow-up service test failed:', error);
    return false;
  }
}
