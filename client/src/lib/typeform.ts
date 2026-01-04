/**
 * Typeform Integration
 * Sends form submissions to Typeform
 */

export interface TypeformSubmission {
  email: string;
  name: string;
  company?: string;
  phone?: string;
  message?: string;
  type: 'demo' | 'saas' | 'contact';
}

/**
 * Submit form data to Typeform
 * Uses MCP Typeform connector if available
 */
export async function submitToTypeform(data: TypeformSubmission): Promise<boolean> {
  try {
    // Use the MCP Typeform connector via the backend
    const response = await fetch('/api/integrations/typeform/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      console.error('Typeform submission failed:', response.statusText);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error submitting to Typeform:', error);
    return false;
  }
}

/**
 * Format submission data for Typeform
 */
export function formatTypeformData(data: TypeformSubmission): Record<string, string> {
  return {
    email: data.email,
    name: data.name,
    company: data.company || '',
    phone: data.phone || '',
    message: data.message || '',
    type: data.type,
    timestamp: new Date().toISOString(),
  };
}
