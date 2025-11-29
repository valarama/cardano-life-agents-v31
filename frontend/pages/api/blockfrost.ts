import type { NextApiRequest, NextApiResponse } from 'next';

// Real Blockfrost API Integration
const BLOCKFROST_API_KEY = process.env.BLOCKFROST_API_KEY || 'previewXlD9QbEVxbzTHiAblJGz0q9Oz5m1bMlX';
const BLOCKFROST_URL = 'https://cardano-preview.blockfrost.io/api/v0';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { action, address, txHash, poolId } = req.query;

  const headers = {
    'project_id': BLOCKFROST_API_KEY,
    'Content-Type': 'application/json'
  };

  try {
    let data;

    switch (action) {
      // Get Address Info
      case 'address':
        const addrRes = await fetch(`${BLOCKFROST_URL}/addresses/${address}`, { headers });
        data = await addrRes.json();
        break;

      // Get Address UTXOs
      case 'utxos':
        const utxoRes = await fetch(`${BLOCKFROST_URL}/addresses/${address}/utxos`, { headers });
        data = await utxoRes.json();
        break;

      // Get Transaction Details
      case 'tx':
        const txRes = await fetch(`${BLOCKFROST_URL}/txs/${txHash}`, { headers });
        data = await txRes.json();
        break;

      // Get Stake Pool Info
      case 'pool':
        const poolRes = await fetch(`${BLOCKFROST_URL}/pools/${poolId}`, { headers });
        data = await poolRes.json();
        break;

      // Get Network Info
      case 'network':
        const netRes = await fetch(`${BLOCKFROST_URL}/network`, { headers });
        data = await netRes.json();
        break;

      // Get Latest Block
      case 'block':
        const blockRes = await fetch(`${BLOCKFROST_URL}/blocks/latest`, { headers });
        data = await blockRes.json();
        break;

      // Get Protocol Parameters
      case 'params':
        const paramsRes = await fetch(`${BLOCKFROST_URL}/epochs/latest/parameters`, { headers });
        data = await paramsRes.json();
        break;

      // Get Address Transactions
      case 'transactions':
        const txsRes = await fetch(`${BLOCKFROST_URL}/addresses/${address}/transactions?order=desc`, { headers });
        data = await txsRes.json();
        break;

      // Get Governance Actions (for DAO)
      case 'governance':
        const govRes = await fetch(`${BLOCKFROST_URL}/governance/proposals`, { headers });
        data = await govRes.json();
        break;

      // Get DReps
      case 'dreps':
        const drepsRes = await fetch(`${BLOCKFROST_URL}/governance/dreps`, { headers });
        data = await drepsRes.json();
        break;

      default:
        return res.status(400).json({ error: 'Invalid action' });
    }

    return res.status(200).json({ success: true, data });

  } catch (error: any) {
    console.error('Blockfrost API error:', error);
    return res.status(500).json({ 
      error: 'Blockfrost API error', 
      message: error.message 
    });
  }
}
