/**
 * Retell AI API Routes
 * Provides endpoints for voice call management
 */

import { Router, Request, Response } from 'express';
import { requireAuth, AuthenticatedRequest } from '../_core/authMiddleware';
import {
  isRetellConfigured,
  createPhoneCall,
  createWebCall,
  getCall,
  listCalls,
  endCall,
  listAgents,
  testConnection,
  getDemoCallData,
  getDemoCalls,
} from '../services/retell-ai';

const router = Router();

router.get('/status', async (_req: Request, res: Response) => {
  const configured = isRetellConfigured();
  
  res.json({
    success: true,
    configured,
    message: configured 
      ? 'Retell AI is configured. Use authenticated endpoints to test connection.'
      : 'Retell AI not configured. Set RETELL_API_KEY to enable.',
  });
});

router.get('/status/test', requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const configured = isRetellConfigured();
    
    if (!configured) {
      return res.json({
        success: true,
        configured: false,
        connected: false,
        message: 'Retell AI not configured. Set RETELL_API_KEY to enable.',
      });
    }

    const connectionTest = await testConnection();
    
    res.json({
      success: true,
      configured: true,
      connected: connectionTest.success,
      message: connectionTest.message,
    });
  } catch (error) {
    console.error('Retell status test error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to test connection',
    });
  }
});

router.post('/call/phone', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { fromNumber, toNumber, agentId, metadata } = req.body;

    if (!fromNumber || !toNumber) {
      return res.status(400).json({
        success: false,
        error: 'fromNumber and toNumber are required',
      });
    }

    const call = await createPhoneCall({ fromNumber, toNumber, agentId, metadata });

    res.json({
      success: true,
      call,
    });
  } catch (error) {
    console.error('Retell phone call error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create call',
    });
  }
});

router.post('/call/web', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { agentId, metadata } = req.body;

    if (!agentId) {
      return res.status(400).json({
        success: false,
        error: 'agentId is required',
      });
    }

    const call = await createWebCall({ agentId, metadata });

    res.json({
      success: true,
      call,
    });
  } catch (error) {
    console.error('Retell web call error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create web call',
    });
  }
});

router.get('/call/:callId', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { callId } = req.params;
    const call = await getCall(callId);

    res.json({
      success: true,
      call,
    });
  } catch (error) {
    console.error('Retell get call error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get call',
    });
  }
});

router.get('/calls', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 20;
    const sortOrder = (req.query.sortOrder as 'ascending' | 'descending') || 'descending';

    const calls = await listCalls({ limit, sortOrder });

    res.json({
      success: true,
      calls,
    });
  } catch (error) {
    console.error('Retell list calls error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to list calls',
    });
  }
});

router.post('/call/:callId/end', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { callId } = req.params;
    await endCall(callId);

    res.json({
      success: true,
      message: 'Call ended successfully',
    });
  } catch (error) {
    console.error('Retell end call error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to end call',
    });
  }
});

router.get('/agents', requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const agents = await listAgents();

    res.json({
      success: true,
      agents,
    });
  } catch (error) {
    console.error('Retell list agents error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to list agents',
    });
  }
});

router.get('/demo/call', (_req: Request, res: Response) => {
  res.json({
    success: true,
    isDemo: true,
    call: getDemoCallData(),
  });
});

router.get('/demo/calls', (_req: Request, res: Response) => {
  res.json({
    success: true,
    isDemo: true,
    calls: getDemoCalls(),
  });
});

export default router;
