/**
 * Automation Service - AI-powered automation engine
 * Automatiza tudo que o usuário faz baseado em comportamento e contexto
 * Note: This service is optional and only works when BUILT_IN_FORGE_API_KEY is configured
 */

import { invokeLLM } from '../_core/llm';

const isAutomationEnabled = () => {
  return !!(process.env.BUILT_IN_FORGE_API_KEY && process.env.BUILT_IN_FORGE_API_KEY.length > 0);
};

export interface UserBehavior {
  pageViews: string[];
  timeOnPage: number;
  interactions: string[];
  sentiment: string;
  lastAction: string;
  engagementScore: number; // 0-100
}

export interface AutomationAction {
  type: 'read' | 'print' | 'chat' | 'navigate' | 'highlight' | 'summarize';
  content: string;
  priority: 'high' | 'medium' | 'low';
  timing: 'immediate' | 'delayed' | 'scheduled';
}

export interface PersonalizedExperience {
  contentSuggestions: string[];
  uiAdjustments: Record<string, any>;
  automatedActions: AutomationAction[];
  nextSteps: string[];
}

function getDefaultAutomations(behavior: UserBehavior): AutomationAction[] {
  const actions: AutomationAction[] = [];
  
  if (behavior.engagementScore < 30) {
    actions.push({
      type: 'chat',
      content: 'Posso ajudar com alguma duvida?',
      priority: 'medium',
      timing: 'delayed',
    });
  }
  
  if (behavior.pageViews.includes('/pricing')) {
    actions.push({
      type: 'highlight',
      content: 'Plano mais popular',
      priority: 'high',
      timing: 'immediate',
    });
  }
  
  return actions;
}

function getDefaultPersonalizedExperience(behavior: UserBehavior): PersonalizedExperience {
  return {
    contentSuggestions: [
      'Explore o modo demo',
      'Conheca o Oliver, seu assistente',
      'Veja casos de sucesso',
    ],
    uiAdjustments: {},
    automatedActions: getDefaultAutomations(behavior),
    nextSteps: [
      'Agendar demonstracao',
      'Testar plataforma',
    ],
  };
}

function getDefaultDynamicContent(contentType: 'headline' | 'description' | 'cta' | 'notification'): string {
  const defaults: Record<string, string> = {
    headline: 'Transforme seu negocio',
    description: 'Automatize processos e cresca com inteligencia.',
    cta: 'Comecar agora',
    notification: 'Novidades disponiveis!',
  };
  return defaults[contentType] || '';
}

/**
 * Analisar comportamento do usuário e gerar automações
 */
export async function generateAutomations(behavior: UserBehavior): Promise<AutomationAction[]> {
  if (!isAutomationEnabled()) {
    return getDefaultAutomations(behavior);
  }
  
  try {
    const prompt = `Analyze this user behavior and generate smart automation actions:

User Behavior:
- Pages visited: ${behavior.pageViews.join(', ')}
- Time on page: ${behavior.timeOnPage}s
- Recent interactions: ${behavior.interactions.join(', ')}
- Sentiment: ${behavior.sentiment}
- Last action: ${behavior.lastAction}
- Engagement: ${behavior.engagementScore}%

Generate automation actions (read, print, chat, navigate, highlight, summarize) that would improve their experience.

Respond with ONLY a valid JSON array (no markdown, no backticks):
[
  {
    "type": "read|print|chat|navigate|highlight|summarize",
    "content": "what to do",
    "priority": "high|medium|low",
    "timing": "immediate|delayed|scheduled"
  }
]`;

    const result = await invokeLLM({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = result.choices[0].message.content;
    const responseText = typeof content === 'string' ? content : '';

    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      console.warn('Gemini returned non-JSON response, using defaults');
      return getDefaultAutomations(behavior);
    }

    const actions = JSON.parse(jsonMatch[0]);
    return actions.map((a: any) => ({
      type: a.type || 'chat',
      content: a.content || '',
      priority: a.priority || 'medium',
      timing: a.timing || 'immediate',
    }));
  } catch (error) {
    console.error('Error generating automations:', error);
    return [];
  }
}

/**
 * Gerar experiência personalizada baseada no comportamento
 */
export async function generatePersonalizedExperience(
  behavior: UserBehavior,
  userProfile: Record<string, any>
): Promise<PersonalizedExperience> {
  if (!isAutomationEnabled()) {
    return getDefaultPersonalizedExperience(behavior);
  }
  
  try {
    const prompt = `Create a personalized experience for this user:

User Behavior:
- Pages visited: ${behavior.pageViews.join(', ')}
- Engagement: ${behavior.engagementScore}%
- Sentiment: ${behavior.sentiment}

User Profile:
${JSON.stringify(userProfile, null, 2)}

Generate:
1. Content suggestions (3-5 items)
2. UI adjustments (colors, layout, visibility)
3. Automated actions to take
4. Next steps to guide them

Respond with ONLY a valid JSON object (no markdown, no backticks):
{
  "contentSuggestions": ["suggestion1", "suggestion2"],
  "uiAdjustments": {"property": "value"},
  "automatedActions": [{"type": "chat", "content": "message", "priority": "high", "timing": "immediate"}],
  "nextSteps": ["step1", "step2"]
}`;

    const result = await invokeLLM({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = result.choices[0].message.content;
    const responseText = typeof content === 'string' ? content : '';

    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.warn('Gemini returned non-JSON response, using defaults');
      return getDefaultPersonalizedExperience(behavior);
    }

    const parsed = JSON.parse(jsonMatch[0]);

    return {
      contentSuggestions: parsed.contentSuggestions || [],
      uiAdjustments: parsed.uiAdjustments || {},
      automatedActions: (parsed.automatedActions || []).map((a: any) => ({
        type: a.type || 'chat',
        content: a.content || '',
        priority: a.priority || 'medium',
        timing: a.timing || 'immediate',
      })),
      nextSteps: parsed.nextSteps || [],
    };
  } catch (error) {
    console.error('Error generating personalized experience:', error);
    return {
      contentSuggestions: [],
      uiAdjustments: {},
      automatedActions: [],
      nextSteps: [],
    };
  }
}

/**
 * Ler e resumir conteúdo da página
 */
export async function readAndSummarize(pageContent: string, maxLength = 300): Promise<string> {
  if (!isAutomationEnabled()) {
    return pageContent.slice(0, maxLength);
  }
  
  try {
    const prompt = `Summarize this page content in ${maxLength} characters or less. Be concise and highlight key points:

${pageContent}

Respond with ONLY the summary, no other text.`;

    const result = await invokeLLM({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = result.choices[0].message.content;
    return typeof content === 'string' ? content.slice(0, maxLength) : '';
  } catch (error) {
    console.error('Error reading and summarizing:', error);
    return '';
  }
}

/**
 * Gerar conteúdo dinâmico baseado no contexto
 */
export async function generateDynamicContent(
  context: string,
  contentType: 'headline' | 'description' | 'cta' | 'notification'
): Promise<string> {
  if (!isAutomationEnabled()) {
    return getDefaultDynamicContent(contentType);
  }
  
  try {
    const typeGuides: Record<string, string> = {
      headline: 'Create a compelling headline (max 10 words)',
      description: 'Create a brief description (max 50 words)',
      cta: 'Create a call-to-action button text (max 5 words)',
      notification: 'Create a notification message (max 30 words)',
    };

    const prompt = `${typeGuides[contentType]} for this context:
${context}

Respond with ONLY the content, no other text.`;

    const result = await invokeLLM({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = result.choices[0].message.content;
    return typeof content === 'string' ? content : '';
  } catch (error) {
    console.error('Error generating dynamic content:', error);
    return '';
  }
}

/**
 * Detectar e sugerir ações baseado em mudança de página
 */
export async function suggestPageActions(
  currentPage: string,
  previousPage: string,
  userHistory: string[]
): Promise<string[]> {
  if (!isAutomationEnabled()) {
    return [];
  }
  
  try {
    const prompt = `User navigated from "${previousPage}" to "${currentPage}".
Previous pages: ${userHistory.join(', ')}

Suggest 2-3 smart actions to take automatically (read, highlight, summarize, notify, etc):

Respond with ONLY a JSON array (no markdown, no backticks):
["action1", "action2", "action3"]`;

    const result = await invokeLLM({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = result.choices[0].message.content;
    const responseText = typeof content === 'string' ? content : '';

    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return [];
    }

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('Error suggesting page actions:', error);
    return [];
  }
}
