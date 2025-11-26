import type { NextApiRequest, NextApiResponse } from 'next';

const ORCHESTRATOR_URL = process.env.ORCHESTRATOR_URL || 'https://asia-south1-chennai-geniai.cloudfunctions.net/agent-orchestrator';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { walletAddress, config } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ error: 'Wallet address is required' });
    }

    // Try to create/get agent from orchestrator
    try {
      const response = await fetch(ORCHESTRATOR_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create',
          walletAddress,
          config: config || {}
        }),
        signal: AbortSignal.timeout(10000)
      });

      if (response.ok) {
        const data = await response.json();
        return res.status(200).json(data);
      }
    } catch (orchError) {
      console.log('Orchestrator unavailable, using local agent');
    }

    // Return local agent data
    return res.status(200).json({
      agentId: `agent-${walletAddress.slice(0, 8)}-${Date.now()}`,
      walletAddress,
      status: 'active',
      totalInteractions: 0,
      earnings: 0,
      createdAt: new Date().toISOString(),
      config: config || {
        name: 'CardanoLife Agent',
        personality: 'professional',
        learningRate: 0.7,
        privacyLevel: 'high'
      }
    });

  } catch (error: any) {
    console.error('Agent create error:', error);
    return res.status(500).json({ 
      error: 'Failed to create agent',
      message: error.message 
    });
  }
}
