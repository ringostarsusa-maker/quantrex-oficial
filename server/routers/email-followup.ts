/**
 * Email Follow-up Router - Automação de follow-up com leads
 */

import { router, publicProcedure } from '../_core/trpc';
import { sendFollowupEmails, testFollowupService } from '../services/email-followup';

export const emailFollowupRouter = router({
  /**
   * Enviar follow-up emails para leads não contatados há 24h
   */
  sendFollowupEmails: publicProcedure.mutation(async () => {
    const result = await sendFollowupEmails();
    return result;
  }),

  /**
   * Testar serviço de follow-up
   */
  testService: publicProcedure.query(async () => {
    const isWorking = await testFollowupService();
    return {
      success: isWorking,
      message: isWorking
        ? 'Email follow-up service is working'
        : 'Email follow-up service test failed',
    };
  }),
});
