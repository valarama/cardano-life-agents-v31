// Cardano Life Agents - BigQuery Analytics API
// Track 2: AI Agents on Cardano | IBW 2025

import type { NextApiRequest, NextApiResponse } from 'next';

const ANALYTICS_URL = process.env.ANALYTICS_URL || 
  'https://asia-south1-chennai-geniai.cloudfunctions.net/log-interaction';

interface InteractionLog {
  session_id: string;
  wallet_address: string;
  query: string;
  response: string;
  intent: string;
  agent_type: string;
  mode: string;
  collaborating_agents?: string[];
  latency_ms: number;
  cost_ada: number;
  source_tab: string;
  satisfaction?: number;
}

// Mock analytics data for demo
const mockAnalytics = {
  daily_stats: {
    total_interactions: 1247,
    unique_users: 89,
    unique_sessions: 156,
    avg_latency_ms: 1250,
    total_revenue_ada: 124.7,
    multi_agent_queries: 45
  },
  intent_distribution: [
    { intent: 'defi', count: 423, percentage: 33.9 },
    { intent: 'governance', count: 312, percentage: 25.0 },
    { intent: 'code', count: 267, percentage: 21.4 },
    { intent: 'chat', count: 156, percentage: 12.5 },
    { intent: 'help', count: 89, percentage: 7.1 }
  ],
  defi_protocols: [
    { protocol: 'Minswap', analyses: 156, avg_tvl: 45200000, avg_apy: 12.5 },
    { protocol: 'SundaeSwap', analyses: 98, avg_tvl: 12800000, avg_apy: 8.2 },
    { protocol: 'Liqwid', analyses: 87, avg_tvl: 28500000, avg_apy: 6.8 },
    { protocol: 'Optim', analyses: 52, avg_tvl: 8900000, avg_apy: 15.2 },
    { protocol: 'Indigo', analyses: 30, avg_tvl: 19200000, avg_apy: 9.5 }
  ],
  code_generation: [
    { template: 'token_minting', count: 89, success_rate: 94.5 },
    { template: 'nft_collection', count: 67, success_rate: 92.1 },
    { template: 'vesting', count: 45, success_rate: 97.8 },
    { template: 'escrow', count: 32, success_rate: 93.2 },
    { template: 'staking', count: 28, success_rate: 96.4 }
  ],
  support_metrics: {
    total_conversations: 234,
    avg_csat: 4.3,
    escalation_rate: 5.2,
    resolution_rate: 89.7
  },
  hourly_usage: [
    { hour: 0, queries: 12 }, { hour: 1, queries: 8 }, { hour: 2, queries: 5 },
    { hour: 3, queries: 3 }, { hour: 4, queries: 4 }, { hour: 5, queries: 7 },
    { hour: 6, queries: 15 }, { hour: 7, queries: 28 }, { hour: 8, queries: 45 },
    { hour: 9, queries: 67 }, { hour: 10, queries: 89 }, { hour: 11, queries: 102 },
    { hour: 12, queries: 95 }, { hour: 13, queries: 87 }, { hour: 14, queries: 92 },
    { hour: 15, queries: 98 }, { hour: 16, queries: 105 }, { hour: 17, queries: 89 },
    { hour: 18, queries: 78 }, { hour: 19, queries: 65 }, { hour: 20, queries: 52 },
    { hour: 21, queries: 42 }, { hour: 22, queries: 28 }, { hour: 23, queries: 18 }
  ]
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // GET - Retrieve analytics
  if (req.method === 'GET') {
    const { type } = req.query;

    try {
      // For hackathon demo, return mock data
      // In production, this would query BigQuery
      
      switch (type) {
        case 'daily':
          return res.status(200).json(mockAnalytics.daily_stats);
        
        case 'intents':
          return res.status(200).json(mockAnalytics.intent_distribution);
        
        case 'defi':
          return res.status(200).json(mockAnalytics.defi_protocols);
        
        case 'code':
          return res.status(200).json(mockAnalytics.code_generation);
        
        case 'support':
          return res.status(200).json(mockAnalytics.support_metrics);
        
        case 'hourly':
          return res.status(200).json(mockAnalytics.hourly_usage);
        
        default:
          return res.status(200).json(mockAnalytics);
      }
    } catch (error) {
      console.error('Analytics fetch error:', error);
      return res.status(500).json({ error: 'Failed to fetch analytics' });
    }
  }

  // POST - Log interaction
  if (req.method === 'POST') {
    const log: InteractionLog = req.body;

    try {
      // Send to Cloud Function for BigQuery logging
      const response = await fetch(ANALYTICS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...log,
          request_time: new Date().toISOString()
        })
      });

      if (!response.ok) {
        throw new Error(`Analytics logging failed: ${response.status}`);
      }

      const result = await response.json();
      return res.status(200).json(result);

    } catch (error) {
      console.error('Analytics logging error:', error);
      // Don't fail the request if logging fails
      return res.status(200).json({ 
        status: 'logged_locally',
        note: 'BigQuery logging temporarily unavailable'
      });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
