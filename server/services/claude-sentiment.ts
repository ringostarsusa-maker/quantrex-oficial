/**
 * Sentiment Analysis Service (Stub)
 * Returns mock data for sentiment analysis features
 */

type Message = {
  role: string;
  content: string;
};

type SentimentType = 'hesitant' | 'confused' | 'excited' | 'objecting' | 'interested' | 'neutral';

export async function analyzeSentiment(messages: Message[]): Promise<{
  sentiment: SentimentType;
  confidence: number;
  summary: string;
}> {
  return {
    sentiment: 'interested',
    confidence: 0.85,
    summary: 'User appears interested in the product',
  };
}

export async function findRelevantVideos(
  sentiment: SentimentType,
  topic: string,
  conversationContext: string
): Promise<Array<{
  id: string;
  title: string;
  url: string;
  relevance: number;
}>> {
  return [];
}

export function generateCTA(sentiment: SentimentType): {
  text: string;
  action: string;
  urgency: 'low' | 'medium' | 'high';
} {
  const ctaMap: Record<SentimentType, { text: string; action: string; urgency: 'low' | 'medium' | 'high' }> = {
    hesitant: { text: 'Learn More', action: 'show_demo', urgency: 'low' },
    confused: { text: 'Get Help', action: 'contact_support', urgency: 'medium' },
    excited: { text: 'Get Started Now', action: 'signup', urgency: 'high' },
    objecting: { text: 'See FAQ', action: 'show_faq', urgency: 'medium' },
    interested: { text: 'Schedule Demo', action: 'book_demo', urgency: 'high' },
    neutral: { text: 'Explore Features', action: 'browse', urgency: 'low' },
  };

  return ctaMap[sentiment] || ctaMap.neutral;
}
