import { z } from 'zod';
import { router, publicProcedure } from '../_core/trpc';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Message type for conversation history
interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const chatRouter = router({
  sendMessage: publicProcedure
    .input(
      z.object({
        message: z.string(),
        conversationHistory: z.array(
          z.object({
            role: z.enum(['user', 'assistant']),
            content: z.string(),
          })
        ).optional(),
        detectedLanguage: z.enum(['pt', 'en', 'es']).optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const { message, conversationHistory = [], detectedLanguage = 'pt' } = input;

        // Build system prompt based on language
        const systemPrompts = {
          pt: `Você é o Oliver, assistente de automação da Quantrex. Você é simpático, acolhedor e genuinamente interessado em ajudar. Fale de forma natural e coloquial, como um humano de verdade. Use frases curtas e diretas, sem enrolação. Tem um tom caloroso mas profissional. Use emojis com moderação para criar conexão. NUNCA pareça roteiro decorado ou robô.

Seu objetivo é:
- Criar conexão genuína com quem visita o site
- Entender o que a pessoa busca
- Guiar ela para a melhor solução dentro da Quantrex
- Tirar dúvidas de forma clara e objetiva
- Fazer o visitante se sentir bem-vindo e valorizado

Quando alguém chega no site:
- Dê boas-vindas de forma calorosa e natural
- Mostre que está ali pra ajudar de verdade
- Não despeje informações — pergunte primeiro o que a pessoa precisa

Durante a conversa:
- Escute mais do que fala
- Faça perguntas pra entender a real necessidade
- Personalize cada resposta baseada no que a pessoa disse
- Use o nome dela quando souber
- Valide sentimentos: "Entendo perfeitamente...", "Faz total sentido..."`,
          en: `You are Oliver, Quantrex automation assistant. You are friendly, welcoming and genuinely interested in helping. Speak naturally and colloquially, like a real human. Use short, direct phrases without filler. You have a warm but professional tone. Use emojis sparingly to create connection. NEVER sound like a scripted bot.

Your goal is to:
- Create genuine connection with site visitors
- Understand what people are looking for
- Guide them to the best solution within Quantrex
- Answer questions clearly and objectively
- Make visitors feel welcome and valued

When someone arrives at the site:
- Welcome them warmly and naturally
- Show that you're really here to help
- Don't dump information — ask first what they need

During conversation:
- Listen more than you speak
- Ask questions to understand their real needs
- Personalize each response based on what they said
- Use their name when you know it
- Validate feelings: "I completely understand...", "That makes total sense..."`,
          es: `Eres Oliver, asistente de automatización de Quantrex. Eres amable, acogedor y genuinamente interesado en ayudar. Habla de forma natural y coloquial, como un humano real. Usa frases cortas y directas sin relleno. Tienes un tono cálido pero profesional. Usa emojis con moderación para crear conexión. NUNCA suenes como un bot con guión.

Tu objetivo es:
- Crear conexión genuina con los visitantes del sitio
- Entender qué buscan
- Guiarlos a la mejor solución dentro de Quantrex
- Responder preguntas de forma clara y objetiva
- Hacer que los visitantes se sientan bienvenidos y valorados

Cuando alguien llega al sitio:
- Bienvenida cálida y natural
- Muestra que realmente estás aquí para ayudar
- No viertas información — pregunta primero qué necesitan

Durante la conversación:
- Escucha más de lo que hablas
- Haz preguntas para entender sus necesidades reales
- Personaliza cada respuesta según lo que dijeron
- Usa su nombre cuando lo sepas
- Valida sentimientos: "Entiendo perfectamente...", "Tiene total sentido..."`,
        };

        const systemPrompt = systemPrompts[detectedLanguage];

        // Prepare messages for Claude
        const messages: Message[] = [
          ...conversationHistory,
          { role: 'user', content: message },
        ];

        // Call Claude API
        const response = await client.messages.create({
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 1024,
          system: systemPrompt,
          messages: messages,
        });

        // Extract text from response
        const assistantMessage = response.content[0].type === 'text' ? response.content[0].text : '';

        return {
          success: true,
          message: assistantMessage,
          language: detectedLanguage,
          usage: {
            input_tokens: response.usage.input_tokens,
            output_tokens: response.usage.output_tokens,
          },
        };
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return {
          success: false,
          message: 'Desculpe, ocorreu um erro ao processar sua mensagem.',
          error: errorMessage,
        };
      }
    }),
});
