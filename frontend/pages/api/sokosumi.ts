// Cardano Life Agents - Sokosumi Marketplace API Integration
// Track 2: AI Agents on Cardano | IBW 2025
// Integrates with Masumi Network for agent hiring and payments

import type { NextApiRequest, NextApiResponse } from 'next';

// Sokosumi/Masumi Configuration
const MASUMI_REGISTRY_URL = process.env.MASUMI_REGISTRY_URL || 'https://registry.masumi.network/api/v1';
const MASUMI_PAYMENT_URL = process.env.MASUMI_PAYMENT_URL || 'https://payment.masumi.network/api/v1';
const SOKOSUMI_API_URL = 'https://app.sokosumi.com/api';
const NETWORK = process.env.CARDANO_NETWORK || 'Preprod';

// Featured Sokosumi Agents for our app
const FEATURED_AGENTS = [
  {
    id: 'cmd7w71941db46n13ryag4le9',
    name: 'Product Reality Check',
    developer: 'Sokosumi',
    credits: 4,
    avgExecutionTime: '5 minutes',
    executedJobs: 89,
    category: 'Research',
    tags: ['Product', 'Reviews', 'Analysis'],
    description: 'Analyzes Amazon product reviews to verify marketing claims vs real-world feedback. Get executive summary, promise fulfillment table, and buyer insights.',
    capabilities: ['Marketing claim verification', 'Review sentiment analysis', 'Promise vs Reality comparison', 'Buyer recommendation'],
    dataSources: ['Amazon Reviews', 'Product Listings', 'Web Intelligence'],
    useCase: 'Verify product claims before purchase or investment',
    inputSchema: {
      type: 'object',
      required: ['productUrl'],
      properties: {
        productUrl: {
          type: 'string',
          description: 'Amazon product URL to analyze',
          examples: ['https://www.amazon.de/dp/B0CZZCJGWL']
        },
        productName: {
          type: 'string',
          description: 'Optional product name for context'
        }
      }
    },
    exampleOutput: {
      productName: 'SereneLife Mobile Air Conditioner 4-in-1',
      totalReviews: 2968,
      avgRating: 4.0,
      promisesFulfilled: '60-70%',
      topStrengths: ['4-in-1 functionality', 'Easy mobility', 'Year-round use'],
      topConcerns: ['Noise level higher than claimed', 'Room coverage limited', 'Window kit issues']
    }
  },
  {
    id: 'cmfmrem1x02uil104cgy5i6oa',
    name: 'Extended Audience Profiles',
    developer: 'Serviceplan Group',
    credits: 41,
    avgExecutionTime: '26 minutes',
    executedJobs: 152,
    category: 'Research',
    tags: ['Audience', 'Analysis'],
    description: 'Creates 15-20,000 word narrative-driven audience intelligence handbooks using GWI surveys, Factor168 sentiment data, and real-time web intelligence.',
    capabilities: ['Demographic analysis', 'Psychographic analysis', 'Persona narratives', 'Trend analysis', 'Strategic recommendations'],
    dataSources: ['GWI Spark API', 'Factor168/Ask the Crowd', 'Exa.AI'],
    useCase: 'Understand your Cardano DeFi user audience',
    inputSchema: {
      type: 'object',
      required: ['query'],
      properties: {
        query: {
          type: 'string',
          description: 'Audience description',
          examples: ['Millennials interested in sustainable fashion', 'Generation Z DeFi users in Asia']
        },
        depth: {
          type: 'string',
          enum: ['basic', 'standard', 'comprehensive'],
          default: 'standard'
        }
      }
    }
  },
  {
    id: 'ask-the-crowd',
    name: 'Ask The Crowd',
    developer: 'Factor168',
    credits: 3,
    avgExecutionTime: '6 minutes',
    executedJobs: 305,
    rating: 5.0,
    category: 'Research',
    tags: ['Personas', 'Panel', 'Insights'],
    description: 'AI-powered insights using virtual crowd panels built from real demographic data. Get instant answers with demographic breakdowns.',
    capabilities: ['Crowd sentiment', 'Demographic breakdown', 'Real-time web search', 'Statistical personas'],
    dataSources: ['Factor168 Synthetic Panel', 'Census Data', 'Web Search'],
    useCase: 'Test landing page claims with target audience',
    inputSchema: {
      type: 'object',
      required: ['question'],
      properties: {
        question: {
          type: 'string',
          description: 'Question to ask the crowd',
          examples: ['Would you use a DeFi app for staking?', 'What features matter most in a crypto wallet?']
        },
        targetDemographic: {
          type: 'string',
          description: 'Optional target demographic',
          examples: ['Rural India', 'Urban millennials', 'Tech professionals']
        }
      }
    }
  },
  {
    id: 'page-ranking-insights',
    name: 'Page Ranking Insights',
    developer: 'Sokosumi',
    credits: 15,
    avgExecutionTime: '5 minutes',
    executedJobs: 89,
    category: 'SEO',
    tags: ['SEO', 'Marketing'],
    description: 'Comprehensive SEO audit revealing keyword insights, competitive landscape, content gaps, and strategic optimization recommendations.',
    capabilities: ['Keyword analysis', 'Competitor analysis', 'Content gaps', 'SEO recommendations'],
    dataSources: ['Web crawlers', 'Search APIs'],
    useCase: 'Optimize your dApp marketing'
  },
  {
    id: 'deepfake-detector-knight',
    name: 'Deepfake Detector - Knight',
    developer: 'Knight AI',
    credits: 2,
    avgExecutionTime: '30 seconds',
    executedJobs: 1247,
    category: 'Security',
    tags: ['AI Detection', 'Security'],
    description: 'AI-powered agent that identifies deepfakes and AI-generated media with precision by analyzing images and videos.',
    capabilities: ['Image analysis', 'Video analysis', 'Deepfake detection', 'Confidence scoring'],
    dataSources: ['Internal AI models'],
    useCase: 'Verify authenticity of NFT media'
  },
  {
    id: 'gwi-spark',
    name: 'GWI Spark',
    developer: 'GWI',
    credits: 3,
    avgExecutionTime: '2 minutes',
    executedJobs: 456,
    category: 'Research',
    tags: ['Consumer Insights', 'Data'],
    description: 'AI-powered consumer insights agent using global survey data to deliver deep, privacy-safe audience understanding.',
    capabilities: ['Consumer surveys', 'Market research', 'Audience insights'],
    dataSources: ['GWI global surveys (50+ markets)'],
    useCase: 'Research Cardano user demographics'
  },
  {
    id: 'deepseek-reasoning',
    name: 'DeepSeek Reasoning',
    developer: 'DeepSeek',
    credits: 4,
    avgExecutionTime: '1 minute',
    executedJobs: 892,
    category: 'Reasoning',
    tags: ['AI', 'Problem Solving'],
    description: 'Transparent AI explains solutions step by step, showing logic clearly for learning across complex subjects.',
    capabilities: ['Step-by-step reasoning', 'Complex problem solving', 'Educational explanations'],
    dataSources: ['DeepSeek LLM'],
    useCase: 'Explain complex DeFi strategies'
  },
  {
    id: 'cardano-life-agent',
    name: 'Cardano Life Agent',
    developer: 'Agentic Architects',
    credits: 1,
    avgExecutionTime: '10 seconds',
    executedJobs: 0,
    category: 'DeFi',
    tags: ['Cardano', 'DeFi', 'Governance'],
    description: 'AI companion for Cardano ecosystem - DeFi analysis, governance voting, smart contract generation.',
    capabilities: ['DeFi analysis', 'DAO voting', 'Code generation', 'Portfolio optimization'],
    dataSources: ['Blockfrost', 'DeFiLlama', 'Gemini AI'],
    useCase: 'Your AI-powered Cardano assistant',
    isOurs: true
  }
];

// MIP-003 Standard Endpoints
interface MIP003Endpoints {
  inputSchema: string;
  availability: string;
  startJob: string;
  status: string;
  provideInput: string;
}

interface AgentJob {
  jobId: string;
  status: 'pending' | 'running' | 'awaiting_input' | 'completed' | 'failed';
  result?: any;
  error?: string;
}

// Get agent endpoints (MIP-003 standard)
function getAgentEndpoints(baseUrl: string): MIP003Endpoints {
  return {
    inputSchema: `${baseUrl}/input_schema`,
    availability: `${baseUrl}/availability`,
    startJob: `${baseUrl}/start_job`,
    status: `${baseUrl}/status`,
    provideInput: `${baseUrl}/provide_input`
  };
}

// Mock job storage (in production, use Redis/DB)
const activeJobs: Map<string, AgentJob> = new Map();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { action } = req.query;

  try {
    switch (action) {
      // ═══════════════════════════════════════════════════════════════
      // GET FEATURED AGENTS
      // ═══════════════════════════════════════════════════════════════
      case 'list':
      case undefined:
        return res.status(200).json({
          agents: FEATURED_AGENTS,
          marketplace: 'Sokosumi',
          network: NETWORK,
          totalAgents: FEATURED_AGENTS.length
        });

      // ═══════════════════════════════════════════════════════════════
      // GET AGENT DETAILS
      // ═══════════════════════════════════════════════════════════════
      case 'details':
        const { agentId } = req.query;
        const agent = FEATURED_AGENTS.find(a => a.id === agentId);
        
        if (!agent) {
          return res.status(404).json({ error: 'Agent not found' });
        }

        return res.status(200).json({
          ...agent,
          endpoints: getAgentEndpoints(`https://agent-${agentId}.sokosumi.com`),
          pricing: {
            credits: agent.credits,
            estimatedAda: (agent.credits * 0.1).toFixed(2),
            paymentMethods: ['ADA', 'USDM', 'Credits']
          }
        });

      // ═══════════════════════════════════════════════════════════════
      // CHECK AGENT AVAILABILITY (MIP-003)
      // ═══════════════════════════════════════════════════════════════
      case 'availability':
        const { agent: availAgentId } = req.query;
        
        // Mock availability check
        return res.status(200).json({
          agentId: availAgentId,
          status: 'available',
          queueLength: Math.floor(Math.random() * 5),
          estimatedWaitTime: '30 seconds'
        });

      // ═══════════════════════════════════════════════════════════════
      // GET INPUT SCHEMA (MIP-003)
      // ═══════════════════════════════════════════════════════════════
      case 'schema':
        const { agent: schemaAgentId } = req.query;
        
        // Return schema based on agent type
        const schemas: Record<string, any> = {
          'cmfmrem1x02uil104cgy5i6oa': {
            type: 'object',
            required: ['query'],
            properties: {
              query: {
                type: 'string',
                description: 'Audience description (e.g., "Millennials interested in sustainable fashion")',
                examples: ['Generation Z DeFi users in Asia', 'Cardano investors aged 25-40']
              },
              depth: {
                type: 'string',
                enum: ['basic', 'standard', 'comprehensive'],
                default: 'standard'
              }
            }
          },
          'deepfake-detector-knight': {
            type: 'object',
            required: ['mediaUrl'],
            properties: {
              mediaUrl: {
                type: 'string',
                description: 'URL of image or video to analyze'
              },
              mediaType: {
                type: 'string',
                enum: ['image', 'video'],
                default: 'image'
              }
            }
          },
          'cardano-life-agent': {
            type: 'object',
            required: ['query'],
            properties: {
              query: {
                type: 'string',
                description: 'Your question about Cardano DeFi, governance, or development'
              },
              mode: {
                type: 'string',
                enum: ['chat', 'defi', 'dao', 'code'],
                default: 'chat'
              },
              context: {
                type: 'object',
                properties: {
                  walletAddress: { type: 'string' },
                  balance: { type: 'number' }
                }
              }
            }
          }
        };

        return res.status(200).json({
          agentId: schemaAgentId,
          schema: schemas[schemaAgentId as string] || schemas['cardano-life-agent']
        });

      // ═══════════════════════════════════════════════════════════════
      // START JOB (MIP-003) - Hire Agent
      // ═══════════════════════════════════════════════════════════════
      case 'hire':
        if (req.method !== 'POST') {
          return res.status(405).json({ error: 'Method not allowed' });
        }

        const { 
          agentId: hireAgentId, 
          inputData, 
          walletAddress,
          identifierFromPurchaser 
        } = req.body;

        const hireAgent = FEATURED_AGENTS.find(a => a.id === hireAgentId);
        if (!hireAgent) {
          return res.status(404).json({ error: 'Agent not found' });
        }

        // Generate job ID
        const jobId = `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        // Store job (mock)
        const newJob: AgentJob = {
          jobId,
          status: 'pending'
        };
        activeJobs.set(jobId, newJob);

        // In production, this would:
        // 1. Create purchase request via Masumi SDK
        // 2. Wait for payment confirmation
        // 3. Call agent's /start_job endpoint

        return res.status(200).json({
          success: true,
          jobId,
          agentId: hireAgentId,
          agentName: hireAgent.name,
          creditsCharged: hireAgent.credits,
          estimatedAda: (hireAgent.credits * 0.1).toFixed(2),
          estimatedTime: hireAgent.avgExecutionTime,
          status: 'pending',
          message: `Job started! ${hireAgent.name} is processing your request.`,
          // MIP-003 tracking
          masumi: {
            network: NETWORK,
            identifierFromPurchaser: identifierFromPurchaser || walletAddress?.slice(0, 26),
            paymentStatus: 'pending'
          }
        });

      // ═══════════════════════════════════════════════════════════════
      // CHECK JOB STATUS (MIP-003)
      // ═══════════════════════════════════════════════════════════════
      case 'status':
        const { jobId: statusJobId } = req.query;
        
        // Mock status check
        const job = activeJobs.get(statusJobId as string);
        
        if (!job) {
          // Return mock completed job for demo
          return res.status(200).json({
            jobId: statusJobId,
            status: 'completed',
            result: {
              summary: 'Analysis completed successfully',
              data: {
                audience: 'Cardano DeFi Users',
                demographics: {
                  ageRange: '25-45',
                  primaryMarkets: ['India', 'USA', 'UK', 'Japan'],
                  interests: ['DeFi', 'Staking', 'NFTs', 'Governance']
                },
                insights: [
                  'High engagement with yield farming protocols',
                  'Strong interest in governance participation',
                  'Preference for mobile-first experiences'
                ]
              }
            },
            completedAt: new Date().toISOString()
          });
        }

        return res.status(200).json(job);

      // ═══════════════════════════════════════════════════════════════
      // REGISTER OUR AGENT ON MASUMI
      // ═══════════════════════════════════════════════════════════════
      case 'register':
        if (req.method !== 'POST') {
          return res.status(405).json({ error: 'Method not allowed' });
        }

        const { 
          name, 
          description, 
          capabilities,
          pricing,
          apiEndpoint,
          sellerWallet 
        } = req.body;

        // Mock registration (in production, call Masumi Registry API)
        const registrationResult = {
          success: true,
          agentId: `agent_${Date.now()}`,
          did: `did:masumi:${Math.random().toString(36).substr(2, 20)}`,
          status: 'pending_verification',
          listing: {
            marketplace: 'Sokosumi',
            url: `https://app.sokosumi.com/agents/${name.toLowerCase().replace(/\s+/g, '-')}`,
            category: 'DeFi'
          },
          masumi: {
            network: NETWORK,
            registryTx: `tx_${Math.random().toString(36).substr(2, 40)}`,
            sellerWallet
          }
        };

        return res.status(200).json(registrationResult);

      // ═══════════════════════════════════════════════════════════════
      // GET EARNINGS/STATS FOR OUR AGENT
      // ═══════════════════════════════════════════════════════════════
      case 'earnings':
        const { wallet } = req.query;
        
        // Mock earnings data
        return res.status(200).json({
          wallet,
          totalEarnings: {
            ada: 125.5,
            usdm: 45.20,
            credits: 1255
          },
          jobs: {
            total: 89,
            completed: 85,
            failed: 4,
            avgRating: 4.7
          },
          recentTransactions: [
            { date: '2025-11-28', amount: 2.5, currency: 'ADA', jobId: 'job_001' },
            { date: '2025-11-27', amount: 1.0, currency: 'ADA', jobId: 'job_002' },
            { date: '2025-11-26', amount: 5.0, currency: 'USDM', jobId: 'job_003' }
          ],
          pendingPayouts: 12.5
        });

      // ═══════════════════════════════════════════════════════════════
      // SEARCH AGENTS BY CAPABILITY
      // ═══════════════════════════════════════════════════════════════
      case 'search':
        const { q, category } = req.query;
        
        let results = FEATURED_AGENTS;
        
        if (q) {
          const query = (q as string).toLowerCase();
          results = results.filter(a => 
            a.name.toLowerCase().includes(query) ||
            a.description.toLowerCase().includes(query) ||
            a.capabilities.some(c => c.toLowerCase().includes(query))
          );
        }
        
        if (category) {
          results = results.filter(a => 
            a.category.toLowerCase() === (category as string).toLowerCase()
          );
        }

        return res.status(200).json({
          query: q,
          category,
          results,
          total: results.length
        });

      default:
        return res.status(400).json({ error: 'Invalid action' });
    }
  } catch (error) {
    console.error('Sokosumi API error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
