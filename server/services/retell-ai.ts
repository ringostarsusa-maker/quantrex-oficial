/**
 * Retell AI Service - Voice Call Integration
 * Provides phone call automation with AI agents
 * 
 * Required environment variable: RETELL_API_KEY
 */

interface RetellCallResponse {
  call_id: string;
  call_type: 'web_call' | 'phone_call';
  call_status: 'registered' | 'ongoing' | 'ended';
  agent_id: string;
  from_number?: string;
  to_number?: string;
  direction?: 'inbound' | 'outbound';
}

interface CreatePhoneCallParams {
  fromNumber: string;
  toNumber: string;
  agentId?: string;
  metadata?: Record<string, string>;
}

interface CreateWebCallParams {
  agentId: string;
  metadata?: Record<string, string>;
}

interface CallTranscript {
  role: 'agent' | 'user';
  content: string;
  timestamp: number;
}

interface CallDetails {
  call_id: string;
  call_type: string;
  call_status: string;
  start_timestamp?: number;
  end_timestamp?: number;
  duration_seconds?: number;
  transcript?: CallTranscript[];
  recording_url?: string;
  disconnection_reason?: string;
  call_analysis?: {
    sentiment: string;
    call_successful: boolean;
    custom_analysis?: Record<string, unknown>;
  };
}

const RETELL_API_BASE = 'https://api.retellai.com';

function getApiKey(): string | null {
  return process.env.RETELL_API_KEY || null;
}

export function isRetellConfigured(): boolean {
  return !!getApiKey();
}

async function retellRequest<T>(
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  endpoint: string,
  body?: Record<string, unknown>
): Promise<T> {
  const apiKey = getApiKey();
  
  if (!apiKey) {
    throw new Error('RETELL_API_KEY not configured');
  }

  const response = await fetch(`${RETELL_API_BASE}${endpoint}`, {
    method,
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Retell API error (${response.status}): ${errorText}`);
  }

  return response.json() as Promise<T>;
}

/**
 * Create an outbound phone call
 */
export async function createPhoneCall(params: CreatePhoneCallParams): Promise<RetellCallResponse> {
  return retellRequest<RetellCallResponse>('POST', '/v2/create-phone-call', {
    from_number: params.fromNumber,
    to_number: params.toNumber,
    override_agent_id: params.agentId,
    metadata: params.metadata,
  });
}

/**
 * Create a web call (browser-based)
 */
export async function createWebCall(params: CreateWebCallParams): Promise<RetellCallResponse> {
  return retellRequest<RetellCallResponse>('POST', '/v2/create-web-call', {
    agent_id: params.agentId,
    metadata: params.metadata,
  });
}

/**
 * Get call details by ID
 */
export async function getCall(callId: string): Promise<CallDetails> {
  return retellRequest<CallDetails>('GET', `/v2/get-call/${callId}`);
}

/**
 * List all calls with optional filters
 */
export async function listCalls(options?: {
  limit?: number;
  sortOrder?: 'ascending' | 'descending';
  filterCriteria?: Record<string, unknown>;
}): Promise<CallDetails[]> {
  const params = new URLSearchParams();
  if (options?.limit) params.append('limit', options.limit.toString());
  if (options?.sortOrder) params.append('sort_order', options.sortOrder);
  
  const queryString = params.toString();
  const endpoint = queryString ? `/v2/list-calls?${queryString}` : '/v2/list-calls';
  
  return retellRequest<CallDetails[]>('GET', endpoint);
}

/**
 * End an ongoing call
 */
export async function endCall(callId: string): Promise<void> {
  await retellRequest<void>('POST', `/v2/end-call/${callId}`);
}

/**
 * List available agents
 */
export async function listAgents(): Promise<Array<{ agent_id: string; agent_name: string }>> {
  return retellRequest<Array<{ agent_id: string; agent_name: string }>>('GET', '/v2/list-agents');
}

/**
 * Get agent details
 */
export async function getAgent(agentId: string): Promise<Record<string, unknown>> {
  return retellRequest<Record<string, unknown>>('GET', `/v2/get-agent/${agentId}`);
}

/**
 * Test Retell AI connection
 */
export async function testConnection(): Promise<{ success: boolean; message: string }> {
  if (!isRetellConfigured()) {
    return { success: false, message: 'RETELL_API_KEY not configured' };
  }

  try {
    await listAgents();
    return { success: true, message: 'Retell AI connected successfully' };
  } catch (error) {
    return { 
      success: false, 
      message: error instanceof Error ? error.message : 'Connection failed' 
    };
  }
}

/**
 * Demo/Simulation mode - returns mock data without API calls
 */
export function getDemoCallData(): CallDetails {
  return {
    call_id: 'demo-call-001',
    call_type: 'phone_call',
    call_status: 'ended',
    start_timestamp: Date.now() - 300000,
    end_timestamp: Date.now(),
    duration_seconds: 285,
    transcript: [
      { role: 'agent', content: 'Olá, aqui é o Oliver da Quantrex. Como posso ajudá-lo hoje?', timestamp: 0 },
      { role: 'user', content: 'Oi, gostaria de saber mais sobre o serviço de automação.', timestamp: 5 },
      { role: 'agent', content: 'Claro! A Quantrex oferece automação inteligente para seu negócio. Posso agendar uma demonstração?', timestamp: 12 },
      { role: 'user', content: 'Sim, pode ser amanhã às 14h?', timestamp: 20 },
      { role: 'agent', content: 'Perfeito! Agendei para amanhã às 14h. Você receberá um email com os detalhes.', timestamp: 25 },
    ],
    recording_url: 'demo-recording.mp3',
    disconnection_reason: 'completed',
    call_analysis: {
      sentiment: 'positive',
      call_successful: true,
      custom_analysis: {
        lead_qualified: true,
        meeting_scheduled: true,
        next_action: 'demo_scheduled',
      },
    },
  };
}

export function getDemoCalls(): CallDetails[] {
  const baseTime = Date.now();
  return [
    {
      call_id: 'demo-call-001',
      call_type: 'phone_call',
      call_status: 'ended',
      start_timestamp: baseTime - 3600000,
      end_timestamp: baseTime - 3300000,
      duration_seconds: 300,
      disconnection_reason: 'completed',
      call_analysis: { sentiment: 'positive', call_successful: true },
    },
    {
      call_id: 'demo-call-002',
      call_type: 'phone_call',
      call_status: 'ended',
      start_timestamp: baseTime - 7200000,
      end_timestamp: baseTime - 6900000,
      duration_seconds: 180,
      disconnection_reason: 'completed',
      call_analysis: { sentiment: 'neutral', call_successful: true },
    },
    {
      call_id: 'demo-call-003',
      call_type: 'web_call',
      call_status: 'ended',
      start_timestamp: baseTime - 86400000,
      end_timestamp: baseTime - 86100000,
      duration_seconds: 420,
      disconnection_reason: 'completed',
      call_analysis: { sentiment: 'positive', call_successful: true },
    },
  ];
}
