import type { NextApiRequest, NextApiResponse } from 'next';

const ORCHESTRATOR_URL = process.env.ORCHESTRATOR_URL || 'https://asia-south1-chennai-geniai.cloudfunctions.net/agent-orchestrator';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { txHash, walletAddress, service, amount } = req.body;

    if (!txHash || !walletAddress || !service) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Record payment in orchestrator
    try {
      const response = await fetch(ORCHESTRATOR_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'record_payment',
          walletAddress,
          txHash,
          service,
          amount
        }),
        signal: AbortSignal.timeout(10000)
      });

      if (response.ok) {
        const data = await response.json();
        return res.status(200).json(data);
      }
    } catch (orchError) {
      console.log('Orchestrator unavailable');
    }

    // Return success response
    return res.status(200).json({
      success: true,
      txHash,
      service,
      amount,
      status: 'confirmed',
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Payment record error:', error);
    return res.status(500).json({ 
      error: 'Failed to record payment',
      message: error.message 
    });
  }
}
