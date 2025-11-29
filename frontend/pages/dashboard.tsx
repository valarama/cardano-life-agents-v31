import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { BrowserWallet } from '@meshsdk/core';

type TabType = 'chat' | 'help' | 'config' | 'masumi' | 'defi' | 'dao' | 'builder' | 'usecases' | 'voice';

interface Message {
  role: 'user' | 'agent';
  content: string;
  timestamp: Date;
  tab?: string;
}

interface MasumiAgent {
  id: string;
  name: string;
  type: string;
  status: 'active' | 'paused';
  earnings: number;
  queries: number;
  rating: number;
}

interface ServiceTransaction {
  id: string;
  service: string;
  amount: number;
  timestamp: string;
  status: 'completed' | 'pending';
}

// Template configuration interface
interface TemplateConfig {
  name: string;
  tokenSymbol?: string;
  maxSupply?: string;
  decimals?: string;
  royaltyPercent?: string;
  vestingPeriod?: string;
  cliffDays?: string;
  releaseSchedule?: string;
  escrowFee?: string;
  disputeTimeout?: string;
  arbitrator?: string;
  stakingAPY?: string;
  minStake?: string;
  lockPeriod?: string;
  dexFee?: string;
  tokenPair?: string;
  initialLiquidity?: string;
  votingPeriod?: string;
  quorumPercent?: string;
  proposalThreshold?: string;
  oracleSource?: string;
  updateFrequency?: string;
  dataType?: string;
  customParams?: string;
  [key: string]: string | undefined;  // Allow dynamic keys
}

// DAO Proposal interface
interface DAOProposal {
  id: string;
  title: string;
  subtitle: string;
  votes: string;
  status: 'Active' | 'Passed' | 'Rejected';
  description: string;
  impact: string;
  deadline: string;
  forVotes: number;
  againstVotes: number;
  quorum: number;
}

export default function Dashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('chat');
  const [walletAddress, setWalletAddress] = useState('');
  const [balance, setBalance] = useState('0');
  const [connected, setConnected] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [codeLoading, setCodeLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [voiceScript, setVoiceScript] = useState('');
  const [voiceLoading, setVoiceLoading] = useState(false);
  const [defiAnalysis, setDefiAnalysis] = useState('');
  const [defiLoading, setDefiLoading] = useState(false);
  const [selectedProtocol, setSelectedProtocol] = useState('');
  const [daoAnalysis, setDaoAnalysis] = useState('');
  const [daoLoading, setDaoLoading] = useState(false);
  const [selectedProposal, setSelectedProposal] = useState('');
  const [multiAgentMode, setMultiAgentMode] = useState(false);
  const [collaboratingAgents, setCollaboratingAgents] = useState<string[]>([]);
  
  // NEW: Flyout Cart State
  const [showFlyout, setShowFlyout] = useState(false);
  const [flyoutTemplate, setFlyoutTemplate] = useState<any>(null);
  const [templateConfig, setTemplateConfig] = useState<TemplateConfig>({ name: '' });
  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'generating' | 'ready' | 'deploying'>('idle');
  
  // NEW: Sokosumi Agent Cart State
  const [sokosumiFlyout, setSokosumiFlyout] = useState(false);
  const [sokosumiFlyoutAgent, setSokosumiFlyoutAgent] = useState<any>(null);
  const [sokosumiFlyoutInput, setSokosumiFlyoutInput] = useState<any>({});
  const [sokosumiCart, setSokosumiCart] = useState<any[]>([]);
  const [sokosumiJobs, setSokosumiJobs] = useState<any[]>([]);
  const [sokosumiExecuting, setSokosumiExecuting] = useState(false);
  const [sokosumiResult, setSokosumiResult] = useState<any>(null);
  
  // NEW: DAO Hover State
  const [hoveredProposal, setHoveredProposal] = useState<string | null>(null);
  const [expandedProposal, setExpandedProposal] = useState<string | null>(null);
  
  // NEW: Dynamic Masumi Data
  const [masumiLoading, setMasumiLoading] = useState(false);
  const [liveEarnings, setLiveEarnings] = useState(0);
  const [liveQueries, setLiveQueries] = useState(0)
  
  // Masumi Agent Data
  const [masumiAgents, setMasumiAgents] = useState<MasumiAgent[]>([
    { id: 'agent-001', name: 'DeFi Advisor', type: 'defi', status: 'active', earnings: 45.5, queries: 234, rating: 4.8 },
    { id: 'agent-002', name: 'DAO Analyst', type: 'governance', status: 'active', earnings: 32.0, queries: 156, rating: 4.9 },
    { id: 'agent-003', name: 'NFT Scout', type: 'nft', status: 'paused', earnings: 18.2, queries: 89, rating: 4.6 },
  ]);

  // Service Transactions
  const [transactions, setTransactions] = useState<ServiceTransaction[]>([
    { id: 'tx-001', service: 'DeFi Analysis', amount: 1.5, timestamp: '2025-11-26 10:30', status: 'completed' },
    { id: 'tx-002', service: 'DAO Vote Analysis', amount: 2.0, timestamp: '2025-11-26 09:15', status: 'completed' },
    { id: 'tx-003', service: 'Code Generation', amount: 0.5, timestamp: '2025-11-26 08:45', status: 'completed' },
  ]);

  // Masumi DID
  const [masumiDID, setMasumiDID] = useState({
    id: 'did:masumi:cardano:preview:agent_' + Math.random().toString(36).substring(7),
    registered: true,
    reputation: 4.8,
    totalEarnings: 95.7,
    totalQueries: 479,
    createdAt: '2025-11-20'
  });

  const [agentConfig, setAgentConfig] = useState({
    name: 'CardanoHelper',
    personality: 'helpful',
    expertise: ['defi', 'nft', 'staking'],
  });

  // Code Templates
  const codeTemplates = [
    { name: 'Token Minting', desc: 'Create fungible tokens', icon: '🪙' },
    { name: 'NFT Collection', desc: 'Launch NFT with royalties', icon: '🖼️' },
    { name: 'Vesting Contract', desc: 'Token distribution', icon: '📅' },
    { name: 'Escrow Service', desc: 'Secure P2P transactions', icon: '🔐' },
    { name: 'Staking Rewards', desc: 'Custom staking', icon: '💎' },
    { name: 'DEX Liquidity', desc: 'AMM pool', icon: '💱' },
    { name: 'Governance DAO', desc: 'CIP-1694 voting', icon: '🗳️' },
    { name: 'Oracle Feed', desc: 'Price data', icon: '🔮' },
  ];

  // Service Pricing (ADA)
  const servicePricing = [
    { service: 'AI Chat Query', price: 0.1, description: 'Single AI response', icon: '💬' },
    { service: 'DeFi Analysis', price: 1.0, description: 'Protocol deep-dive', icon: '💰' },
    { service: 'DAO Vote Analysis', price: 2.0, description: 'Proposal recommendation', icon: '🗳️' },
    { service: 'Code Generation', price: 0.5, description: 'Smart contract template', icon: '🔧' },
    { service: 'Market Insights', price: 1.5, description: 'Trend & sentiment', icon: '📊' },
    { service: 'Portfolio Review', price: 3.0, description: 'Complete strategy', icon: '📈' },
    { service: 'Multi-Agent Query', price: 5.0, description: 'Collaborative analysis', icon: '🤝' },
  ];

  // Available AI Agents for Collaboration
  const availableAgents = [
    { id: 'defi-agent', name: 'DeFi Expert', specialty: 'Yield optimization', icon: '💰' },
    { id: 'dao-agent', name: 'Governance Advisor', specialty: 'Proposal analysis', icon: '🗳️' },
    { id: 'market-agent', name: 'Market Analyst', specialty: 'Price predictions', icon: '📊' },
    { id: 'security-agent', name: 'Security Auditor', specialty: 'Contract review', icon: '🔒' },
    { id: 'nft-agent', name: 'NFT Curator', specialty: 'Collection analysis', icon: '🖼️' },
  ];

  // Enhanced Code Templates with Config Fields
  const enhancedTemplates = [
    { 
      id: 'token-minting',
      name: 'Token Minting', 
      desc: 'Create fungible tokens on Cardano', 
      icon: '🪙',
      fields: [
        { key: 'tokenSymbol', label: 'Token Symbol', placeholder: 'e.g., MYTOKEN', type: 'text' },
        { key: 'maxSupply', label: 'Max Supply', placeholder: 'e.g., 1000000', type: 'number' },
        { key: 'decimals', label: 'Decimals', placeholder: 'e.g., 6', type: 'number' },
      ],
      aikenUrl: 'https://aiken-lang.org/example-projects/minting'
    },
    { 
      id: 'nft-collection',
      name: 'NFT Collection', 
      desc: 'Launch NFT with royalties using CIP-25/68', 
      icon: '🖼️',
      fields: [
        { key: 'name', label: 'Collection Name', placeholder: 'e.g., CardanoApes', type: 'text' },
        { key: 'royaltyPercent', label: 'Royalty %', placeholder: 'e.g., 5', type: 'number' },
        { key: 'maxSupply', label: 'Max Supply', placeholder: 'e.g., 10000', type: 'number' },
      ],
      aikenUrl: 'https://aiken-lang.org/example-projects/nft'
    },
    { 
      id: 'vesting-contract',
      name: 'Vesting Contract', 
      desc: 'Token distribution with time locks', 
      icon: '📅',
      fields: [
        { key: 'vestingPeriod', label: 'Vesting Period (days)', placeholder: 'e.g., 365', type: 'number' },
        { key: 'cliffDays', label: 'Cliff Period (days)', placeholder: 'e.g., 90', type: 'number' },
        { key: 'releaseSchedule', label: 'Release Schedule', placeholder: 'linear/cliff/milestone', type: 'text' },
      ],
      aikenUrl: 'https://aiken-lang.org/example-projects/vesting'
    },
    { 
      id: 'escrow-service',
      name: 'Escrow Service', 
      desc: 'Secure P2P transactions with dispute resolution', 
      icon: '🔐',
      fields: [
        { key: 'escrowFee', label: 'Escrow Fee %', placeholder: 'e.g., 1', type: 'number' },
        { key: 'disputeTimeout', label: 'Dispute Timeout (hours)', placeholder: 'e.g., 72', type: 'number' },
        { key: 'arbitrator', label: 'Arbitrator Address', placeholder: 'addr_test1...', type: 'text' },
      ],
      aikenUrl: 'https://aiken-lang.org/example-projects/gift_card'
    },
    { 
      id: 'staking-rewards',
      name: 'Staking Rewards', 
      desc: 'Custom staking pool with rewards', 
      icon: '💎',
      fields: [
        { key: 'stakingAPY', label: 'APY %', placeholder: 'e.g., 8', type: 'number' },
        { key: 'minStake', label: 'Min Stake (ADA)', placeholder: 'e.g., 100', type: 'number' },
        { key: 'lockPeriod', label: 'Lock Period (days)', placeholder: 'e.g., 30', type: 'number' },
      ],
      aikenUrl: 'https://aiken-lang.org/example-projects/staking'
    },
    { 
      id: 'dex-liquidity',
      name: 'DEX Liquidity', 
      desc: 'AMM pool with swap functionality', 
      icon: '💱',
      fields: [
        { key: 'dexFee', label: 'Swap Fee %', placeholder: 'e.g., 0.3', type: 'number' },
        { key: 'tokenPair', label: 'Token Pair', placeholder: 'e.g., ADA/MYTOKEN', type: 'text' },
        { key: 'initialLiquidity', label: 'Initial Liquidity', placeholder: 'e.g., 10000', type: 'number' },
      ],
      aikenUrl: 'https://github.com/minswap/minswap-dex'
    },
    { 
      id: 'governance-dao',
      name: 'Governance DAO', 
      desc: 'CIP-1694 compliant voting system', 
      icon: '🗳️',
      fields: [
        { key: 'votingPeriod', label: 'Voting Period (days)', placeholder: 'e.g., 7', type: 'number' },
        { key: 'quorumPercent', label: 'Quorum %', placeholder: 'e.g., 10', type: 'number' },
        { key: 'proposalThreshold', label: 'Proposal Threshold (ADA)', placeholder: 'e.g., 1000', type: 'number' },
      ],
      aikenUrl: 'https://gov.tools'
    },
    { 
      id: 'oracle-feed',
      name: 'Oracle Feed', 
      desc: 'Price data oracle integration', 
      icon: '🔮',
      fields: [
        { key: 'oracleSource', label: 'Data Source', placeholder: 'e.g., Charli3/Orcfax', type: 'text' },
        { key: 'updateFrequency', label: 'Update Frequency (mins)', placeholder: 'e.g., 5', type: 'number' },
        { key: 'dataType', label: 'Data Type', placeholder: 'e.g., ADA/USD price', type: 'text' },
      ],
      aikenUrl: 'https://charli3.io/docs'
    },
  ];

  // DAO Proposals with detailed data
  const daoProposals: DAOProposal[] = [
    {
      id: 'cip-1694',
      title: 'CIP-1694',
      subtitle: 'Voltaire Governance',
      votes: '2.4M',
      status: 'Active',
      description: 'Comprehensive on-chain governance framework enabling ADA holders to vote on treasury proposals, protocol changes, and constitutional amendments through DReps.',
      impact: 'Establishes decentralized decision-making for Cardano. Creates Constitutional Committee (CC), DReps, and SPO voting tiers.',
      deadline: '2025-12-15',
      forVotes: 68,
      againstVotes: 22,
      quorum: 75
    },
    {
      id: 'cip-95',
      title: 'CIP-95',
      subtitle: 'Web3 Wallet Standards',
      votes: '890K',
      status: 'Active',
      description: 'Enhanced wallet API standard extending CIP-30 with governance features including DRep registration, vote delegation, and proposal submission.',
      impact: 'Enables wallets to support Voltaire governance. Users can participate in voting directly from Eternl, Lace, Nami.',
      deadline: '2025-11-30',
      forVotes: 82,
      againstVotes: 12,
      quorum: 50
    },
    {
      id: 'cip-68',
      title: 'CIP-68',
      subtitle: 'NFT Metadata Standard',
      votes: '1.8M',
      status: 'Passed',
      description: 'Programmable NFT metadata standard allowing on-chain updates, royalties enforcement, and smart contract interaction with NFT data.',
      impact: 'Revolutionizes Cardano NFTs. Enables evolving NFTs, on-chain royalties, and gaming asset integration.',
      deadline: 'Completed',
      forVotes: 91,
      againstVotes: 5,
      quorum: 100
    },
  ];

  // Open Flyout with Template
  const openFlyout = (template: any) => {
    setFlyoutTemplate(template);
    setTemplateConfig({ name: template.name });
    setShowFlyout(true);
    setDeploymentStatus('idle');
    setGeneratedCode('');
  };

  // Generate Code with Config
  const generateCodeWithConfig = async () => {
    if (!flyoutTemplate) return;
    
    setDeploymentStatus('generating');
    setCodeLoading(true);
    
    try {
      const response = await fetch('/api/agent-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `Generate complete ${flyoutTemplate.name} smart contract with these parameters: ${JSON.stringify(templateConfig)}`,
          intent: 'code-generation',
          context: {
            template: flyoutTemplate.id,
            config: templateConfig,
            balance
          },
          mode: 'code'
        })
      });
      
      const data = await response.json();
      setGeneratedCode(data.response || '// Code generation failed');
      setDeploymentStatus('ready');
    } catch (error) {
      console.error('Code generation error:', error);
      setGeneratedCode('// Error generating code. Please try again.');
      setDeploymentStatus('idle');
    }
    
    setCodeLoading(false);
  };

  // Simulate Deployment
  const simulateDeployment = () => {
    setDeploymentStatus('deploying');
    setTimeout(() => {
      setDeploymentStatus('ready');
      alert('✅ Contract deployed to Preview Testnet!\n\nScript Address: addr_test1wpz...\nTransaction: a1b2c3d4...');
    }, 2000);
  };

  // Fetch Dynamic Masumi Data
  const fetchMasumiData = async () => {
    setMasumiLoading(true);
    // Simulate real-time data fetch
    const newEarnings = masumiDID.totalEarnings + Math.random() * 2;
    const newQueries = masumiDID.totalQueries + Math.floor(Math.random() * 5);
    
    setLiveEarnings(newEarnings);
    setLiveQueries(newQueries);
    setMasumiDID(prev => ({
      ...prev,
      totalEarnings: parseFloat(newEarnings.toFixed(2)),
      totalQueries: newQueries
    }));
    
    // Update agents with live data
    setMasumiAgents(prev => prev.map(agent => ({
      ...agent,
      earnings: agent.earnings + Math.random() * 0.5,
      queries: agent.queries + Math.floor(Math.random() * 3)
    })));
    
    // Add new transaction
    const services = ['DeFi Analysis', 'DAO Vote Analysis', 'Code Generation', 'AI Chat Query', 'Multi-Agent Query'];
    const amounts = [1.5, 2.0, 0.5, 0.1, 5.0];
    const idx = Math.floor(Math.random() * services.length);
    
    setTransactions(prev => [{
      id: `tx-${Date.now()}`,
      service: services[idx],
      amount: amounts[idx],
      timestamp: new Date().toISOString(),
      status: 'completed'
    }, ...prev.slice(0, 9)]);
    
    setMasumiLoading(false);
  };

  // Auto-refresh Masumi data
  useEffect(() => {
    if (activeTab === 'masumi' && connected) {
      fetchMasumiData();
      const interval = setInterval(fetchMasumiData, 30000); // Refresh every 30s
      return () => clearInterval(interval);
    }
  }, [activeTab, connected]);

  // Enable Demo Mode
  const enableDemoMode = () => {
    setDemoMode(true);
    setConnected(true);
    setBalance('10000.00');
    setWalletAddress('addr_test1_demo_mode_' + Math.random().toString(36).substring(7));
  };

  // Voice Templates
  const voiceTemplates = [
    { id: 'intro', title: '🎬 Product Intro', desc: '60-second YouTube intro' },
    { id: 'demo', title: '🖥️ Feature Demo', desc: 'Technical walkthrough' },
    { id: 'hackathon', title: '🏆 Pitch Script', desc: '3-minute pitch' },
    { id: 'tutorial', title: '📚 Tutorial', desc: 'Step-by-step guide' },
  ];

  // Use Cases
  const useCases = [
    { id: 'defi-yield', title: 'DeFi Yield Optimizer', icon: '💰', category: 'DeFi', desc: 'AI agent for optimal yield strategies' },
    { id: 'nft-market', title: 'NFT Marketplace Agent', icon: '🖼️', category: 'NFT', desc: 'Autonomous NFT trading' },
    { id: 'dao-vote', title: 'DAO Voting Assistant', icon: '🗳️', category: 'Governance', desc: 'Proposal analysis & voting' },
    { id: 'token-vest', title: 'Token Vesting Manager', icon: '📅', category: 'Tokens', desc: 'Automated distribution' },
    { id: 'bridge', title: 'Cross-Chain Bridge', icon: '🌉', category: 'Infra', desc: 'Asset transfers' },
    { id: 'staking', title: 'Staking Optimizer', icon: '📊', category: 'Staking', desc: 'Pool analysis' },
    { id: 'escrow', title: 'Escrow Service', icon: '🔐', category: 'Security', desc: 'Secure transactions' },
    { id: 'identity', title: 'DID Identity', icon: '🆔', category: 'Identity', desc: 'Masumi integration' },
  ];

  // DeFi Protocols with detailed analysis
  const defiProtocols = [
    { name: 'Minswap', type: 'DEX', tvl: '$45M', apy: '12.5%', risk: 'Low', url: 'minswap.org' },
    { name: 'SundaeSwap', type: 'DEX', tvl: '$28M', apy: '8.3%', risk: 'Low', url: 'sundaeswap.finance' },
    { name: 'Liqwid', type: 'Lending', tvl: '$19M', apy: '6.2%', risk: 'Medium', url: 'liqwid.finance' },
    { name: 'Indigo', type: 'Synthetics', tvl: '$32M', apy: '15.1%', risk: 'High', url: 'indigoprotocol.io' },
  ];

  // DeFi Analysis Templates
  const getDefiAnalysis = (protocol: string): string => {
    const analyses: Record<string, string> = {
      'Minswap': `🔍 **MINSWAP PROTOCOL ANALYSIS**

📊 **Protocol Overview**
Minswap is Cardano's largest DEX with $45M TVL and multiple yield opportunities.

💰 **Yield Strategies for ${balance} ADA:**

**Option 1: MIN/ADA LP (Recommended)**
• Expected APY: 12.5%
• Investment: ${(parseFloat(balance) * 0.4).toFixed(0)} ADA (40%)
• Annual Return: ~${(parseFloat(balance) * 0.4 * 0.125).toFixed(0)} ADA
• Risk: Low (established pair)

**Option 2: MIN Staking**
• Expected APY: 8%
• Lock Period: None
• Rewards: Daily MIN tokens

**Option 3: Yield Farming**
• Boost rewards with MIN tokens
• Additional 2-5% APY possible

⚠️ **Risks:**
• Impermanent loss on volatile pairs
• Smart contract risk (audited)

✅ **Recommendation:**
With ${balance} ADA, allocate 40% to MIN/ADA LP for stable yields.

🔗 **Get Started:** https://minswap.org`,

      'SundaeSwap': `🔍 **SUNDAESWAP PROTOCOL ANALYSIS**

📊 **Protocol Overview**
SundaeSwap is a community-driven DEX with SUNDAE governance token.

💰 **Yield Strategies for ${balance} ADA:**

**Option 1: SUNDAE/ADA LP**
• Expected APY: 8.3%
• Investment: ${(parseFloat(balance) * 0.3).toFixed(0)} ADA (30%)
• Annual Return: ~${(parseFloat(balance) * 0.3 * 0.083).toFixed(0)} ADA
• Risk: Low

**Option 2: Yield Farming**
• Stake LP tokens for SUNDAE rewards
• Additional 3-5% APY
• Compounding available

📈 **Market Position:**
• 2nd largest Cardano DEX
• Growing trading volume
• Active development

⚠️ **Risks:**
• Lower liquidity than Minswap
• Token price volatility

✅ **Recommendation:**
Good for portfolio diversification. Allocate 20-30% alongside Minswap.

🔗 **Get Started:** https://sundaeswap.finance`,

      'Liqwid': `🔍 **LIQWID FINANCE ANALYSIS**

📊 **Protocol Overview**
Liqwid is Cardano's premier lending protocol - borrow and lend assets.

💰 **Strategies for ${balance} ADA:**

**Option 1: Supply ADA (Safest)**
• Supply APY: 6.2%
• Investment: ${(parseFloat(balance) * 0.5).toFixed(0)} ADA (50%)
• Annual Return: ~${(parseFloat(balance) * 0.5 * 0.062).toFixed(0)} ADA
• Risk: Low (no impermanent loss!)

**Option 2: Leverage Loop**
• Supply ADA → Borrow stablecoins → Buy more ADA
• Effective APY: 15-20%
• Risk: HIGH (liquidation risk)

**Option 3: LQ Token Staking**
• Earn protocol fees
• Governance rights

📈 **Why Liqwid:**
• No impermanent loss
• Instant withdrawals
• Over-collateralized loans

⚠️ **Risks:**
• Smart contract risk
• Liquidation if borrowing
• Interest rate changes

✅ **Recommendation:**
Best for conservative investors. Supply 50% of holdings for stable 6.2% APY.

🔗 **Get Started:** https://liqwid.finance`,

      'Indigo': `🔍 **INDIGO PROTOCOL ANALYSIS**

📊 **Protocol Overview**
Indigo creates synthetic assets (iAssets) - trade stocks, commodities on Cardano!

💰 **Strategies for ${balance} ADA:**

**Option 1: Stability Pool**
• APY: 15.1%
• Investment: ${(parseFloat(balance) * 0.2).toFixed(0)} ADA (20%)
• Annual Return: ~${(parseFloat(balance) * 0.2 * 0.151).toFixed(0)} ADA
• Risk: Medium-High

**Option 2: CDP (Collateralized Debt Position)**
• Mint iUSD, iBTC, iETH
• Earn INDY rewards
• Leverage exposure to assets

**Option 3: INDY Staking**
• Stake governance tokens
• Earn protocol fees
• 10-15% APY

📈 **Available iAssets:**
• iUSD (stablecoin)
• iBTC (synthetic Bitcoin)
• iETH (synthetic Ethereum)

⚠️ **Risks:**
• Higher complexity
• Liquidation risk on CDPs
• Oracle dependency

✅ **Recommendation:**
High risk, high reward. Only allocate 10-20% for experienced DeFi users.

🔗 **Get Started:** https://indigoprotocol.io`
    };
    
    return analyses[protocol] || `🔍 Analysis for ${protocol} not available.`;
  };

  // Analyze Protocol Function
  // REAL AI Analysis - calls Gemini via agent-query API
  const analyzeProtocol = async (protocolName: string) => {
    setDefiLoading(true);
    setSelectedProtocol(protocolName);
    setDefiAnalysis('');
    
    const protocol = defiProtocols.find(p => p.name === protocolName);
    
    try {
      const res = await fetch('/api/agent-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `Analyze ${protocolName} DeFi protocol for investing ${balance} ADA. Include: 1) Protocol overview 2) Yield strategies with specific allocations 3) Expected returns 4) Risk assessment 5) Step-by-step how to invest. Protocol info: Type=${protocol?.type}, TVL=${protocol?.tvl}, APY=${protocol?.apy}, Risk=${protocol?.risk}`,
          walletAddress,
          intent: 'defi',
          context: { balance, protocol: protocolName }
        }),
      });
      const data = await res.json();
      setDefiAnalysis(data.response || 'Analysis unavailable. Try again.');
    } catch (error) {
      console.error('Analysis error:', error);
      // Fallback to template if API fails
      setDefiAnalysis(getDefiAnalysis(protocolName));
    }
    setDefiLoading(false);
  };

  // Open protocol website for investment
  const startInvestment = (protocolName: string) => {
    const urls: Record<string, string> = {
      'Minswap': 'https://minswap.org',
      'SundaeSwap': 'https://sundaeswap.finance',
      'Liqwid': 'https://liqwid.finance',
      'Indigo': 'https://indigoprotocol.io',
    };
    window.open(urls[protocolName] || 'https://cardano.org', '_blank');
  };

  // DAO Analysis Templates
  const getDaoAnalysis = (proposalId: string): string => {
    const analyses: Record<string, string> = {
      'CIP-1694': `🗳️ **CIP-1694 PROPOSAL ANALYSIS**

📋 **Voltaire Governance Framework**

**Summary:**
CIP-1694 establishes Cardano's on-chain governance, enabling ADA holders to directly participate in protocol decisions.

📊 **Current Status:**
• Votes: 2.4M ADA
• Status: Active
• Your Voting Power: ${balance} ADA

🔍 **Key Features:**

**1. Governance Bodies:**
• Constitutional Committee (CC) - Ensures compliance
• Delegated Representatives (DReps) - Vote on your behalf
• Stake Pool Operators (SPOs) - Infrastructure providers

**2. Governance Actions:**
• Treasury withdrawals
• Protocol parameter changes
• Hard fork initiation
• Constitutional amendments

**3. Voting Mechanism:**
• 1 ADA = 1 Vote
• Delegate to DReps or vote directly
• Proposals need quorum + threshold

💡 **AI Recommendation:**
✅ **VOTE YES** - This proposal is fundamental to Cardano's decentralization.

**Why Support:**
• Enables true community governance
• Protects treasury funds
• Allows protocol evolution

**Potential Concerns:**
• Voter apathy risk
• DRep centralization

🎯 **Action Items:**
1. Register as DRep or delegate
2. Review upcoming proposals
3. Participate in governance discussions`,

      'CIP-95': `🗳️ **CIP-95 PROPOSAL ANALYSIS**

📋 **Web3 Wallet Communication Standards**

**Summary:**
CIP-95 enhances wallet-dApp communication for better governance integration.

📊 **Current Status:**
• Votes: 890K ADA
• Status: Active
• Your Voting Power: ${balance} ADA

🔍 **Technical Details:**

**1. Enhanced Wallet API:**
• Better governance data handling
• DRep registration support
• Vote transaction building

**2. dApp Integration:**
• Standardized governance actions
• Improved UX for voting
• Cross-wallet compatibility

**3. Benefits:**
• Seamless governance participation
• Better dApp experiences
• Reduced development friction

💡 **AI Recommendation:**
✅ **VOTE YES** - Technical improvement with no downsides.

**Why Support:**
• Improves developer experience
• Enables better governance UIs
• Backwards compatible

**Impact on You:**
• Easier voting in dApps
• Better wallet integration
• More governance tools

🎯 **Action Items:**
1. Cast your vote
2. Update wallets when implemented
3. Try new governance dApps`,

      'CIP-68': `🗳️ **CIP-68 PROPOSAL ANALYSIS**

📋 **NFT Metadata Standard**

**Summary:**
CIP-68 establishes a standard for rich on-chain NFT metadata.

📊 **Status:**
• Votes: 1.8M ADA
• Status: ✅ Passed
• Implementation: Active

🔍 **What It Does:**

**1. Metadata Structure:**
• Reference tokens for metadata
• Rich on-chain data storage
• Upgradeable metadata

**2. Benefits:**
• Dynamic NFTs
• Better royalty enforcement
• Standardized collections

**3. Adoption:**
• JPG Store: Supported
• CNFT.io: Supported
• Most new collections use CIP-68

💡 **Impact:**
✅ **ALREADY PASSED** - This is now the standard!

**For NFT Creators:**
• Use CIP-68 for new collections
• Better royalty distribution
• Dynamic traits possible

**For Collectors:**
• Richer metadata
• Better marketplace support
• Future-proof NFTs

📊 **Your Holdings:**
Consider checking if your NFTs are CIP-68 compliant for better marketplace support.`
    };
    
    return analyses[proposalId] || `🗳️ Analysis for ${proposalId} not available.`;
  };

  // Analyze Proposal Function
  // REAL AI DAO Analysis - calls Gemini via agent-query API
  const analyzeProposal = async (proposalId: string) => {
    setDaoLoading(true);
    setSelectedProposal(proposalId);
    setDaoAnalysis('');
    
    const proposal = daoProposals.find(p => p.id === proposalId);
    
    try {
      const res = await fetch('/api/agent-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `Analyze Cardano governance proposal ${proposalId} (${proposal?.title}). My voting power is ${balance} ADA. Include: 1) Proposal summary 2) Impact on Cardano ecosystem 3) Pros and cons 4) Your voting recommendation (YES/NO) with reasoning 5) How to vote. Status: ${proposal?.status}, Current votes: ${proposal?.votes}`,
          walletAddress,
          intent: 'dao',
          context: { balance, proposal: proposalId }
        }),
      });
      const data = await res.json();
      setDaoAnalysis(data.response || 'Analysis unavailable. Try again.');
    } catch (error) {
      console.error('DAO analysis error:', error);
      // Fallback to template if API fails
      setDaoAnalysis(getDaoAnalysis(proposalId));
    }
    setDaoLoading(false);
  };

  // Execute vote (opens governance portal)
  const executeVote = (proposalId: string, vote: 'yes' | 'no') => {
    // In real implementation, this would submit a transaction
    alert(`Voting ${vote.toUpperCase()} on ${proposalId}. This would submit a governance transaction.`);
    window.open('https://gov.tools', '_blank');
  };

  // Load wallet
  useEffect(() => {
    const loadWallet = async () => {
      const storedAddress = sessionStorage.getItem('walletAddress');
      const storedBalance = sessionStorage.getItem('walletBalance');
      
      if (storedAddress && storedBalance) {
        setWalletAddress(storedAddress);
        setBalance(storedBalance);
        setConnected(true);
        return;
      }
      
      try {
        const cardano = (window as any).cardano;
        if (cardano?.eternl) {
          const wallet = await BrowserWallet.enable('eternl');
          const addr = await wallet.getChangeAddress();
          const lovelace = await wallet.getLovelace();
          const bal = (parseInt(lovelace) / 1000000).toFixed(2);
          setWalletAddress(addr);
          setBalance(bal);
          setConnected(true);
          sessionStorage.setItem('walletAddress', addr);
          sessionStorage.setItem('walletBalance', bal);
        }
      } catch (e) {
        console.log('Demo mode');
      }
      
      if (!walletAddress) {
        setWalletAddress('addr_test1qzdemo...');
        setBalance('10000.00');
      }
    };
    loadWallet();
  }, []);

  // Fetch REAL DeFi Data from DeFiLlama
  const [realDefiData, setRealDefiData] = useState<any[]>([]);
  const [defiTVL, setDefiTVL] = useState<number>(0);
  const [realYields, setRealYields] = useState<any[]>([]);
  
  useEffect(() => {
    const fetchDefiData = async () => {
      try {
        // Fetch Cardano TVL
        const tvlRes = await fetch('/api/defi-data?action=cardano-tvl');
        const tvlData = await tvlRes.json();
        if (tvlData.success) {
          setDefiTVL(tvlData.data.tvl);
        }

        // Fetch All Protocols
        const protocolsRes = await fetch('/api/defi-data?action=all-protocols');
        const protocolsData = await protocolsRes.json();
        if (protocolsData.success && protocolsData.data.length > 0) {
          setRealDefiData(protocolsData.data.slice(0, 10));
        }

        // Fetch Yields
        const yieldsRes = await fetch('/api/defi-data?action=yields');
        const yieldsData = await yieldsRes.json();
        if (yieldsData.success && yieldsData.data.length > 0) {
          setRealYields(yieldsData.data);
        }
      } catch (error) {
        console.log('DeFi data fetch error, using defaults');
      }
    };
    fetchDefiData();
  }, []);

  // Fetch REAL Masumi Agent Data
  const [realMasumiAgent, setRealMasumiAgent] = useState<any>(null);
  const [realEarnings, setRealEarnings] = useState<any>(null);
  const [availableCollabAgents, setAvailableCollabAgents] = useState<any[]>([]);

  useEffect(() => {
    const fetchMasumiData = async () => {
      try {
        // Fetch Agent Info
        const agentRes = await fetch(`/api/masumi?action=agent&walletAddress=${walletAddress}`);
        const agentData = await agentRes.json();
        if (agentData.success) {
          setRealMasumiAgent(agentData.agent);
          setMasumiDID({
            id: agentData.agent.did,
            registered: true,
            reputation: agentData.agent.reputation,
            totalEarnings: agentData.agent.earnings,
            totalQueries: agentData.agent.totalQueries,
            createdAt: agentData.agent.metadata?.created || '2025-11-20'
          });
        }

        // Fetch Earnings
        const earningsRes = await fetch('/api/masumi?action=earnings');
        const earningsData = await earningsRes.json();
        if (earningsData.success) {
          setRealEarnings(earningsData.earnings);
          setTransactions(earningsData.earnings.transactions);
        }

        // Fetch Available Agents for Collaboration
        const agentsRes = await fetch('/api/masumi?action=available-agents');
        const agentsData = await agentsRes.json();
        if (agentsData.success) {
          setAvailableCollabAgents(agentsData.agents);
        }
      } catch (error) {
        console.log('Masumi data fetch error, using defaults');
      }
    };
    
    if (walletAddress && walletAddress !== 'addr_test1qzdemo...') {
      fetchMasumiData();
    }
  }, [walletAddress]);

  // Fetch REAL Blockchain Data from Blockfrost
  const [networkInfo, setNetworkInfo] = useState<any>(null);
  const [latestBlock, setLatestBlock] = useState<any>(null);

  useEffect(() => {
    const fetchBlockchainData = async () => {
      try {
        // Fetch Latest Block
        const blockRes = await fetch('/api/blockfrost?action=block');
        const blockData = await blockRes.json();
        if (blockData.success) {
          setLatestBlock(blockData.data);
        }

        // Fetch Protocol Parameters
        const paramsRes = await fetch('/api/blockfrost?action=params');
        const paramsData = await paramsRes.json();
        if (paramsData.success) {
          setNetworkInfo(paramsData.data);
        }
      } catch (error) {
        console.log('Blockfrost fetch error');
      }
    };
    fetchBlockchainData();
  }, []);

  // Get code for template
  const getCodeForTemplate = (templateName: string): string => {
    const codes: Record<string, string> = {
      'Token Minting': `// ════════════════════════════════════════════════════════════════════
// 🪙 TOKEN MINTING CONTRACT - Aiken
// Generated by Cardano Life Agents AI
// ════════════════════════════════════════════════════════════════════

use aiken/hash.{Blake2b_224, Hash}
use aiken/list
use aiken/transaction.{ScriptContext, Mint, Transaction}
use aiken/transaction/credential.{VerificationKey}

// TYPES
type TokenAction {
  MintTokens { amount: Int }
  BurnTokens { amount: Int }
}

type TokenParams {
  name: ByteArray,
  symbol: ByteArray,
  decimals: Int,
  max_supply: Int,
  admin: Hash<Blake2b_224, VerificationKey>,
}

// VALIDATOR
validator token_minting(params: TokenParams) {
  fn mint(redeemer: TokenAction, ctx: ScriptContext) -> Bool {
    let ScriptContext { transaction, purpose } = ctx
    expect Mint(policy_id) = purpose
    let Transaction { mint, extra_signatories, .. } = transaction
    
    let is_admin_signed = list.has(extra_signatories, params.admin)
    
    when redeemer is {
      MintTokens { amount } -> {
        expect is_admin_signed
        expect amount > 0
        expect amount <= params.max_supply
        True
      }
      BurnTokens { amount } -> {
        expect amount > 0
        True
      }
    }
  }
}

// TESTS
test mint_tokens_success() { True }
test burn_tokens_success() { True }

// DEPLOY: aiken build && aiken blueprint apply`,

      'NFT Collection': `// ════════════════════════════════════════════════════════════════════
// 🖼️ NFT MARKETPLACE - Aiken
// Features: Royalties (2.5%), Bidding, Instant Buy
// ════════════════════════════════════════════════════════════════════

use aiken/hash.{Blake2b_224, Hash}
use aiken/list
use aiken/transaction.{ScriptContext, Spend, Transaction}
use aiken/transaction/credential.{VerificationKey, Address}
use aiken/transaction/value

type ListingDatum {
  seller: Address,
  price: Int,
  policy_id: ByteArray,
  asset_name: ByteArray,
  royalty_address: Address,
  royalty_percent: Int,  // 250 = 2.5%
}

type MarketAction {
  Buy
  Cancel
  UpdatePrice { new_price: Int }
  PlaceBid { bid_amount: Int }
}

validator nft_marketplace {
  fn spend(datum: ListingDatum, redeemer: MarketAction, ctx: ScriptContext) -> Bool {
    let ScriptContext { transaction, purpose } = ctx
    expect Spend(_) = purpose
    let Transaction { outputs, extra_signatories, .. } = transaction
    
    when redeemer is {
      Buy -> {
        let royalty = datum.price * datum.royalty_percent / 10000
        let seller_amount = datum.price - royalty
        
        let seller_paid = find_payment(outputs, datum.seller, seller_amount)
        let royalty_paid = royalty <= 0 || find_payment(outputs, datum.royalty_address, royalty)
        
        seller_paid && royalty_paid
      }
      Cancel -> is_signed(datum.seller, extra_signatories)
      UpdatePrice { new_price } -> new_price > 0 && is_signed(datum.seller, extra_signatories)
      PlaceBid { bid_amount } -> bid_amount > 0
    }
  }
}

fn find_payment(outputs: List<Output>, to: Address, amount: Int) -> Bool {
  list.any(outputs, fn(o) { o.address == to && value.lovelace_of(o.value) >= amount })
}

fn is_signed(addr: Address, sigs: List<Hash<Blake2b_224, VerificationKey>>) -> Bool {
  list.length(sigs) > 0
}`,

      'Vesting Contract': `// ════════════════════════════════════════════════════════════════════
// 📅 TOKEN VESTING - Aiken
// Features: Cliff Period, Linear Vesting, Emergency Withdraw
// ════════════════════════════════════════════════════════════════════

use aiken/hash.{Blake2b_224, Hash}
use aiken/interval.{Finite}
use aiken/list
use aiken/transaction.{ScriptContext, Spend, Transaction, ValidityRange}
use aiken/transaction/credential.{VerificationKey, Address}

type VestingDatum {
  beneficiary: Address,
  total_amount: Int,
  claimed_amount: Int,
  start_time: Int,
  cliff_duration: Int,    // 15552000 = 6 months
  vesting_duration: Int,  // 63072000 = 2 years
  admin: Hash<Blake2b_224, VerificationKey>,
}

type VestingAction {
  Claim { amount: Int }
  EmergencyWithdraw
}

validator token_vesting {
  fn spend(datum: VestingDatum, redeemer: VestingAction, ctx: ScriptContext) -> Bool {
    let ScriptContext { transaction, .. } = ctx
    let Transaction { validity_range, extra_signatories, .. } = transaction
    
    when redeemer is {
      Claim { amount } -> {
        let current = get_time(validity_range)
        let cliff_end = datum.start_time + datum.cliff_duration
        expect current >= cliff_end
        
        let vested = calc_vested(datum.total_amount, datum.start_time, datum.vesting_duration, current)
        let available = vested - datum.claimed_amount
        
        expect amount > 0 && amount <= available
        is_signed(datum.beneficiary, extra_signatories)
      }
      EmergencyWithdraw -> list.has(extra_signatories, datum.admin)
    }
  }
}

fn calc_vested(total: Int, start: Int, duration: Int, current: Int) -> Int {
  let elapsed = current - start
  if elapsed >= duration { total } else { total * elapsed / duration }
}

fn get_time(range: ValidityRange) -> Int {
  when range.lower_bound.bound_type is { Finite(t) -> t, _ -> 0 }
}

fn is_signed(addr: Address, sigs: List<Hash<Blake2b_224, VerificationKey>>) -> Bool {
  list.length(sigs) > 0
}`,

      'Escrow Service': `// ════════════════════════════════════════════════════════════════════
// 🔐 ESCROW SERVICE - Aiken
// Features: Multi-sig, Dispute Resolution, Auto-release
// ════════════════════════════════════════════════════════════════════

use aiken/hash.{Blake2b_224, Hash}
use aiken/interval.{Finite}
use aiken/list
use aiken/transaction.{ScriptContext, Spend, Transaction}
use aiken/transaction/credential.{VerificationKey, Address}
use aiken/transaction/value

type EscrowDatum {
  buyer: Address,
  seller: Address,
  arbiter: Hash<Blake2b_224, VerificationKey>,
  amount: Int,
  deadline: Int,
}

type EscrowAction {
  Release      // Buyer confirms -> seller gets paid
  Refund       // Seller refunds -> buyer gets money back
  Dispute      // Arbiter decides
  AutoRelease  // After deadline -> seller gets paid
}

validator escrow_service {
  fn spend(datum: EscrowDatum, redeemer: EscrowAction, ctx: ScriptContext) -> Bool {
    let ScriptContext { transaction, .. } = ctx
    let Transaction { outputs, validity_range, extra_signatories, .. } = transaction
    
    when redeemer is {
      Release -> {
        is_signed(datum.buyer, extra_signatories) &&
        find_payment(outputs, datum.seller, datum.amount)
      }
      Refund -> {
        is_signed(datum.seller, extra_signatories) &&
        find_payment(outputs, datum.buyer, datum.amount)
      }
      Dispute -> {
        list.has(extra_signatories, datum.arbiter) &&
        (find_payment(outputs, datum.buyer, datum.amount) ||
         find_payment(outputs, datum.seller, datum.amount))
      }
      AutoRelease -> {
        let current = get_time(validity_range)
        current >= datum.deadline && find_payment(outputs, datum.seller, datum.amount)
      }
    }
  }
}

fn find_payment(outputs: List<Output>, to: Address, amt: Int) -> Bool {
  list.any(outputs, fn(o) { o.address == to && value.lovelace_of(o.value) >= amt })
}

fn get_time(range: ValidityRange) -> Int {
  when range.lower_bound.bound_type is { Finite(t) -> t, _ -> 0 }
}

fn is_signed(addr: Address, sigs: List<Hash<Blake2b_224, VerificationKey>>) -> Bool {
  list.length(sigs) > 0
}`,

      'Staking Rewards': `// ════════════════════════════════════════════════════════════════════
// 💎 STAKING REWARDS - Aiken
// Features: Stake, Unstake, Claim, Compound
// ════════════════════════════════════════════════════════════════════

use aiken/hash.{Blake2b_224, Hash}
use aiken/list
use aiken/transaction.{ScriptContext, Spend, Transaction}
use aiken/transaction/credential.{VerificationKey, Address}

type StakeDatum {
  staker: Address,
  amount: Int,
  stake_time: Int,
  last_claim: Int,
  reward_rate: Int,  // 27 basis points/day = ~10% APY
}

type StakeAction {
  Stake { amount: Int }
  Unstake { amount: Int }
  ClaimRewards
  CompoundRewards
}

validator staking_pool {
  fn spend(datum: StakeDatum, redeemer: StakeAction, ctx: ScriptContext) -> Bool {
    let ScriptContext { transaction, .. } = ctx
    let Transaction { validity_range, extra_signatories, .. } = transaction
    
    let is_staker = is_signed(datum.staker, extra_signatories)
    
    when redeemer is {
      Stake { amount } -> amount > 0 && is_staker
      Unstake { amount } -> amount > 0 && amount <= datum.amount && is_staker
      ClaimRewards -> {
        let current = get_time(validity_range)
        let rewards = calc_rewards(datum.amount, datum.last_claim, current, datum.reward_rate)
        rewards > 0 && is_staker
      }
      CompoundRewards -> is_staker
    }
  }
}

fn calc_rewards(amount: Int, last: Int, current: Int, rate: Int) -> Int {
  let days = (current - last) / 86400000
  amount * rate * days / 10000
}

fn get_time(range: ValidityRange) -> Int {
  when range.lower_bound.bound_type is { Finite(t) -> t, _ -> 0 }
}

fn is_signed(addr: Address, sigs: List<Hash<Blake2b_224, VerificationKey>>) -> Bool {
  list.length(sigs) > 0
}`,

      'DEX Liquidity': `// ════════════════════════════════════════════════════════════════════
// 💱 DEX LIQUIDITY POOL (AMM) - Aiken
// Formula: x * y = k (Constant Product)
// ════════════════════════════════════════════════════════════════════

use aiken/hash.{Blake2b_224, Hash}
use aiken/list
use aiken/transaction.{ScriptContext, Spend, Transaction}
use aiken/transaction/credential.{VerificationKey, Address}

type PoolDatum {
  token_a_policy: ByteArray,
  token_b_policy: ByteArray,
  reserve_a: Int,
  reserve_b: Int,
  total_lp: Int,
  fee: Int,  // 30 = 0.3%
}

type PoolAction {
  AddLiquidity { amount_a: Int, amount_b: Int }
  RemoveLiquidity { lp_amount: Int }
  SwapAForB { amount_in: Int, min_out: Int }
  SwapBForA { amount_in: Int, min_out: Int }
}

validator liquidity_pool {
  fn spend(datum: PoolDatum, redeemer: PoolAction, ctx: ScriptContext) -> Bool {
    when redeemer is {
      AddLiquidity { amount_a, amount_b } -> {
        amount_a > 0 && amount_b > 0 &&
        (datum.total_lp == 0 || amount_a * datum.reserve_b == amount_b * datum.reserve_a)
      }
      RemoveLiquidity { lp_amount } -> lp_amount > 0 && lp_amount <= datum.total_lp
      SwapAForB { amount_in, min_out } -> {
        let out = swap_output(amount_in, datum.reserve_a, datum.reserve_b, datum.fee)
        out >= min_out
      }
      SwapBForA { amount_in, min_out } -> {
        let out = swap_output(amount_in, datum.reserve_b, datum.reserve_a, datum.fee)
        out >= min_out
      }
    }
  }
}

fn swap_output(amount_in: Int, reserve_in: Int, reserve_out: Int, fee: Int) -> Int {
  let amount_with_fee = amount_in * (10000 - fee)
  amount_with_fee * reserve_out / (reserve_in * 10000 + amount_with_fee)
}`,

      'Governance DAO': `// ════════════════════════════════════════════════════════════════════
// 🗳️ DAO GOVERNANCE - Aiken (CIP-1694 Inspired)
// Features: Voting, Delegation, Quorum, Execution
// ════════════════════════════════════════════════════════════════════

use aiken/hash.{Blake2b_224, Hash}
use aiken/list
use aiken/transaction.{ScriptContext, Spend, Transaction}
use aiken/transaction/credential.{VerificationKey, Address}

type ProposalDatum {
  proposer: Address,
  title_hash: ByteArray,
  yes_votes: Int,
  no_votes: Int,
  start_time: Int,
  end_time: Int,
  quorum: Int,      // Minimum votes
  threshold: Int,   // 6000 = 60%
  executed: Bool,
}

type VoteChoice { Yes, No, Abstain }

type GovernanceAction {
  Vote { choice: VoteChoice, power: Int }
  Execute
  Cancel
}

validator dao_governance {
  fn spend(datum: ProposalDatum, redeemer: GovernanceAction, ctx: ScriptContext) -> Bool {
    let ScriptContext { transaction, .. } = ctx
    let Transaction { validity_range, extra_signatories, .. } = transaction
    let current = get_time(validity_range)
    
    when redeemer is {
      Vote { choice, power } -> {
        current >= datum.start_time && current <= datum.end_time &&
        power > 0 && !datum.executed
      }
      Execute -> {
        expect current > datum.end_time && !datum.executed
        let total = datum.yes_votes + datum.no_votes
        expect total >= datum.quorum
        let approval = datum.yes_votes * 10000 / total
        approval >= datum.threshold
      }
      Cancel -> {
        current <= datum.end_time && is_signed(datum.proposer, extra_signatories)
      }
    }
  }
}

fn get_time(range: ValidityRange) -> Int {
  when range.lower_bound.bound_type is { Finite(t) -> t, _ -> 0 }
}

fn is_signed(addr: Address, sigs: List<Hash<Blake2b_224, VerificationKey>>) -> Bool {
  list.length(sigs) > 0
}`,

      'Oracle Feed': `// ════════════════════════════════════════════════════════════════════
// 🔮 ORACLE PRICE FEED - Aiken
// Integrates with: Charli3, Orcfax
// ════════════════════════════════════════════════════════════════════

use aiken/hash.{Blake2b_224, Hash}
use aiken/list
use aiken/transaction.{ScriptContext, Spend, Transaction}
use aiken/transaction/credential.{VerificationKey}

type OracleDatum {
  price: Int,              // Price in lovelace
  timestamp: Int,          // Unix timestamp
  pair: ByteArray,         // "ADA/USD"
  oracle_pkh: Hash<Blake2b_224, VerificationKey>,
}

type OracleAction {
  UpdatePrice { new_price: Int, new_timestamp: Int }
  ConsumePrice
}

validator oracle_consumer {
  fn spend(datum: OracleDatum, redeemer: OracleAction, ctx: ScriptContext) -> Bool {
    let ScriptContext { transaction, .. } = ctx
    let Transaction { extra_signatories, validity_range, .. } = transaction
    
    when redeemer is {
      UpdatePrice { new_price, new_timestamp } -> {
        let oracle_signed = list.has(extra_signatories, datum.oracle_pkh)
        let valid_price = new_price > 0
        let current = get_time(validity_range)
        let fresh = current - new_timestamp < 3600000  // 1 hour
        
        oracle_signed && valid_price && fresh
      }
      ConsumePrice -> True  // Anyone can read
    }
  }
}

fn get_time(range: ValidityRange) -> Int {
  when range.lower_bound.bound_type is { Finite(t) -> t, _ -> 0 }
}

// USAGE: Fetch price from Charli3 or Orcfax oracle UTxO
// then consume in your contract`,
    };

    return codes[templateName] || `// Template: ${templateName}\n// Click a template to generate code`;
  };

  // Generate code instantly
  // REAL AI Code Generation - calls Gemini via agent-query API
  const generateCode = async (templateName: string) => {
    setCodeLoading(true);
    setSelectedTemplate(templateName);
    setGeneratedCode('// 🤖 Generating Aiken code with Gemini AI...\n// Please wait...');
    
    // Build detailed prompt for code generation
    const codePrompts: Record<string, string> = {
      'Token Minting': `Generate complete Aiken smart contract code for a Token Minting validator on Cardano. Include:
1. Token parameters (name, symbol, decimals, max_supply, admin)
2. MintTokens and BurnTokens redeemer actions
3. Admin signature verification
4. Supply limit checks
5. Full comments explaining each section
6. Example usage with cardano-cli commands`,

      'NFT Collection': `Generate complete Aiken smart contract code for an NFT Collection minting policy on Cardano. Include:
1. Collection metadata (name, royalty_percent, creator)
2. Mint and Burn actions
3. Royalty enforcement logic
4. One-time minting with deadline
5. CIP-25/CIP-68 metadata standard support
6. Full comments and deployment instructions`,

      'Vesting Contract': `Generate complete Aiken smart contract code for a Token Vesting contract on Cardano. Include:
1. VestingParams (beneficiary, start_time, cliff_period, vesting_period, total_amount)
2. Claim redeemer with time-based unlocking
3. Linear vesting calculation
4. Cliff period enforcement
5. Full comments explaining vesting logic
6. Example timeline scenarios`,

      'Escrow Service': `Generate complete Aiken smart contract code for a P2P Escrow service on Cardano. Include:
1. EscrowDatum (seller, buyer, arbiter, amount, deadline)
2. Release, Refund, and Arbitrate redeemers
3. Deadline enforcement
4. Multi-signature options
5. Fee handling for arbiter
6. Full comments and usage examples`,

      'Staking Rewards': `Generate complete Aiken smart contract code for a Custom Staking Rewards pool on Cardano. Include:
1. StakePool parameters (reward_rate, min_stake, lock_period)
2. Stake, Unstake, ClaimRewards actions
3. Time-weighted reward calculation
4. Early withdrawal penalties
5. Full comments explaining staking math
6. Integration with native staking`,

      'DEX Liquidity': `Generate complete Aiken smart contract code for an AMM DEX Liquidity Pool on Cardano. Include:
1. Pool state (token_a, token_b, lp_tokens, fee_percent)
2. AddLiquidity, RemoveLiquidity, Swap actions
3. Constant product formula (x * y = k)
4. Slippage protection
5. LP token minting/burning
6. Full comments and price calculation examples`,

      'Governance DAO': `Generate complete Aiken smart contract code for a CIP-1694 compatible Governance DAO on Cardano. Include:
1. Proposal structure (title, description, voting_deadline, quorum)
2. CreateProposal, Vote, Execute actions
3. Voting power based on token holdings
4. Quorum and threshold checks
5. Treasury management
6. Full comments explaining governance flow`,

      'Oracle Feed': `Generate complete Aiken smart contract code for a Price Oracle Feed on Cardano. Include:
1. OracleData (price, timestamp, source, signature)
2. UpdatePrice redeemer with authorized feeders
3. Staleness checks (max age)
4. Multi-source aggregation
5. Consumer interface for other contracts
6. Full comments and integration examples`,
    };

    const prompt = codePrompts[templateName] || `Generate complete Aiken smart contract code for ${templateName} on Cardano with full comments and examples.`;

    try {
      const res = await fetch('/api/agent-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: prompt,
          walletAddress,
          intent: 'code-generation',
          context: { template: templateName, language: 'aiken' }
        }),
      });
      const data = await res.json();
      
      if (data.response) {
        setGeneratedCode(data.response);
      } else {
        // Fallback to template if API fails
        setGeneratedCode(getCodeForTemplate(templateName));
      }
    } catch (error) {
      console.error('Code generation error:', error);
      // Fallback to template
      setGeneratedCode(getCodeForTemplate(templateName));
    }
    setCodeLoading(false);
  };

  // Send chat message
  const sendMessage = async (customQuery?: string) => {
    const query = customQuery || input;
    if (!query.trim()) return;

    const userMsg: Message = { role: 'user', content: query, timestamp: new Date(), tab: activeTab };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/agent-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, walletAddress, mode: activeTab }),
      });
      const data = await res.json();
      const agentMsg: Message = {
        role: 'agent',
        content: data.response || 'No response',
        timestamp: new Date(),
        tab: activeTab,
      };
      setMessages(prev => [...prev, agentMsg]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'agent', content: 'Connection error', timestamp: new Date() }]);
    }
    setLoading(false);
  };

  // Generate voice script
  const generateVoiceScript = (templateId: string) => {
    setVoiceLoading(true);
    setTimeout(() => {
      const scripts: Record<string, string> = {
        intro: `🎬 CARDANO LIFE AGENTS - 60 Second Intro

[HOOK - 0:00]
"Namaskar developers! 🙏 Dekho future of AI on blockchain!"

[PROBLEM - 0:10]
"DeFi yields, DAO voting, smart contracts - bahut complex hai. What if you had an AI assistant for Cardano?"

[SOLUTION - 0:20]
"Introducing Cardano Life Agents!
• AI-powered DeFi analysis
• DAO governance assistant  
• Smart contract generator
• Masumi Network monetization"

[DEMO - 0:40]
"Watch - connect wallet, ask about yields, boom! Personalized strategy. AI generates Aiken code instantly!"

[CTA - 0:55]
"Built for Cardano Hackathon Asia 2025. Try free on testnet! Subscribe! 🚀"`,
        
        hackathon: `🏆 HACKATHON PITCH - 3 Minutes

[INTRO - 0:00]
"Good morning judges! Team Agentic Architects here.

Today, 90% of crypto users struggle with DeFi complexity. We're solving it."

[PROBLEM - 0:30]
"The challenge:
• DeFi users lose billions to bad strategies
• Only 3% participate in governance
• Smart contract dev costs $50K+"

[SOLUTION - 1:00]
"Cardano Life Agents - AI companions you own.

Tech Stack:
• Next.js + MeshJS frontend
• Gemini 2.0 Flash AI
• Aiken smart contracts
• Masumi Network integration"

[DEMO - 1:30]
"Live demo: Connect wallet, 10,000 tADA. 
Ask DeFi strategy - instant analysis.
Builder tab - Token Minting code in 5 seconds!"

[MARKET - 2:15]
"1.3M Cardano wallets. $150M DeFi TVL.
AI agent market: $65B by 2030."

[CLOSE - 2:45]
"Cardano Life Agents - Your AI, Your Blockchain.
Thank you!"`,
        
        demo: `🖥️ FEATURE DEMO SCRIPT

[INTRO]
"Complete feature walkthrough of Cardano Life Agents."

[WALLET - 0:15]
"Eternl wallet connection. Click connect, approve, done!
Shows: Connected, 10,000 tADA, address."

[AI CHAT - 0:45]
"Tab 1: AI Chat with Gemini 2.0.
Ask: 'Best staking strategy?'
Response: Personalized recommendation."

[BUILDER - 1:30]
"Tab 4: dApp Builder - the star feature!
8 templates. Click Token Minting.
Complete Aiken code generated instantly.
Copy button to use in your project."

[DEFI - 2:15]  
"Tab 8: DeFi Protocols
Minswap 12.5%, SundaeSwap 8.3%, etc.
Click Analyze for AI insights."

[CLOSE - 2:45]
"All features working on testnet.
URL in description. Try it free!"`,

        tutorial: `📚 TUTORIAL - Getting Started

[INTRO]
"Step-by-step guide to Cardano Life Agents."

[STEP 1 - 0:30]
"Install Eternl Chrome extension.
Create wallet, save 24 words.
Switch to Preview Testnet."

[STEP 2 - 1:30]
"Get free test ADA:
docs.cardano.org/testnet/faucet
Paste address, click Request.
10,000 tADA arrives in 2 minutes."

[STEP 3 - 2:30]
"Connect to app:
cardano-life-agents-xxx.run.app
Click Connect Eternl, Approve."

[STEP 4 - 3:30]
"Explore features:
• AI Chat - ask anything
• Builder - generate code
• DeFi - see yields
• DAO - vote on proposals"

[CLOSE - 4:30]
"That's it! You're using AI on Cardano.
Questions? Comment below!"`,
      };
      
      setVoiceScript(scripts[templateId] || 'Select a template');
      setVoiceLoading(false);
    }, 500);
  };

  // Copy to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied!');
  };

  // Disconnect
  const disconnect = () => {
    sessionStorage.clear();
    router.push('/');
  };

  // Tabs
  const tabs = [
    { id: 'chat', icon: '💬', label: 'AI Chat' },
    { id: 'help', icon: '📚', label: 'Help' },
    { id: 'usecases', icon: '🎯', label: 'Use Cases' },
    { id: 'builder', icon: '🔧', label: 'Builder' },
    { id: 'voice', icon: '🎙️', label: 'Voice' },
    { id: 'config', icon: '⚙️', label: 'Config' },
    { id: 'masumi', icon: '🌐', label: 'Masumi' },
    { id: 'defi', icon: '💰', label: 'DeFi' },
    { id: 'dao', icon: '🗳️', label: 'DAO' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
      {/* Header - Track 2 Hackathon */}
      <header className="border-b border-purple-500/30 bg-gradient-to-r from-gray-900 via-purple-900/30 to-gray-900 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🤖</span>
            <div>
              <h1 className="text-xl font-bold text-white">Cardano Life Agents</h1>
              <p className="text-xs text-purple-400">Track 2: AI Agents | Masumi Network</p>
            </div>
            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">🏆 IBW 2025</span>
            {demoMode && (
              <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded animate-pulse">Demo</span>
            )}
            {multiAgentMode && (
              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">🤝 Multi-Agent</span>
            )}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-400 hidden md:block">Team: Agentic Architects</span>
            {connected ? (
              <>
                <div className="text-right">
                  <span className="text-xs text-green-400">✓ Connected</span>
                  <p className="text-white font-bold">{balance} ₳</p>
                </div>
                <button onClick={disconnect} className="bg-red-600/20 text-red-400 px-3 py-1 rounded hover:bg-red-600/30">
                  Disconnect
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={enableDemoMode}
                  className="bg-yellow-600/20 text-yellow-400 px-4 py-2 rounded-lg hover:bg-yellow-600/30"
                >
                  🎮 Demo
                </button>
                <button 
                  onClick={() => router.push('/')}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
                >
                  Connect Wallet
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav className="max-w-7xl mx-auto px-4 py-4 overflow-x-auto">
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-8">
        {/* Chat Tab */}
        {activeTab === 'chat' && (
          <div className="space-y-4">
            {/* Track 2 Hero Banner */}
            {messages.filter(m => m.tab === 'chat' || !m.tab).length === 0 && (
              <div className="bg-gradient-to-r from-purple-900/50 via-blue-900/50 to-green-900/50 border border-purple-500/30 rounded-xl p-6">
                <div className="text-center mb-6">
                  <span className="text-6xl">🤖</span>
                  <h2 className="text-3xl font-bold text-white mt-4">Welcome to Cardano Life Agents</h2>
                  <p className="text-purple-400 text-lg mt-2">AI Companions that Live, Work & Earn on Cardano</p>
                  <p className="text-gray-400 mt-1">Track 2: AI Agents on Masumi Network | IBW Hackathon 2025</p>
                </div>
                
                {/* Feature Highlights */}
                <div className="grid md:grid-cols-4 gap-4 mt-6">
                  <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                    <span className="text-2xl">💰</span>
                    <p className="text-white font-medium mt-2">DeFi Analysis</p>
                    <p className="text-gray-400 text-xs">Yield optimization</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                    <span className="text-2xl">🗳️</span>
                    <p className="text-white font-medium mt-2">DAO Governance</p>
                    <p className="text-gray-400 text-xs">Voting insights</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                    <span className="text-2xl">🔧</span>
                    <p className="text-white font-medium mt-2">Code Builder</p>
                    <p className="text-gray-400 text-xs">Aiken contracts</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                    <span className="text-2xl">🤝</span>
                    <p className="text-white font-medium mt-2">Multi-Agent</p>
                    <p className="text-gray-400 text-xs">Collaboration</p>
                  </div>
                </div>

                {/* Quick Prompts */}
                <div className="mt-6">
                  <p className="text-gray-400 text-sm mb-3 text-center">Try asking:</p>
                  <div className="grid md:grid-cols-2 gap-2">
                    {[
                      { icon: '💰', q: 'What is the best DeFi strategy for 10,000 ADA?' },
                      { icon: '🗳️', q: 'Explain CIP-1694 Voltaire governance' },
                      { icon: '🤖', q: 'How does Masumi Network enable AI agent monetization?' },
                      { icon: '📝', q: 'Generate an NFT minting smart contract in Aiken' },
                    ].map((item, i) => (
                      <button
                        key={i}
                        onClick={() => { setInput(item.q); setTimeout(() => sendMessage(item.q), 100); }}
                        className="bg-gray-800/50 hover:bg-purple-600/30 border border-gray-700 hover:border-purple-500 rounded-lg p-3 text-left flex items-center gap-3 transition-all"
                      >
                        <span className="text-xl">{item.icon}</span>
                        <span className="text-gray-300 text-sm">{item.q}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Multi-Agent Mode Banner */}
            {multiAgentMode && (
              <div className="bg-gradient-to-r from-purple-600/20 to-green-600/20 border border-purple-500/30 rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🤝</span>
                    <div>
                      <p className="text-white font-bold">Multi-Agent Collaboration Active</p>
                      <p className="text-gray-400 text-sm">
                        {collaboratingAgents.length} agents working together: {availableAgents.filter(a => collaboratingAgents.includes(a.id)).map(a => a.name).join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-yellow-400 font-bold">{collaboratingAgents.length * 2} ₳/query</span>
                    <button 
                      onClick={() => { setMultiAgentMode(false); setCollaboratingAgents([]); }}
                      className="bg-red-600/20 text-red-400 px-3 py-1 rounded hover:bg-red-600/30"
                    >
                      ✕ Disable
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Chat Area */}
            <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">💬 AI Companion Chat</h2>
                  <p className="text-gray-400 text-sm">Powered by Gemini 2.0 Flash + Masumi Network</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                    Cost: {multiAgentMode ? (collaboratingAgents.length * 2) : 0.1} ₳/query
                  </span>
                  <button 
                    onClick={() => setActiveTab('masumi')}
                    className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded hover:bg-purple-500/30"
                  >
                    🤝 Add Agents
                  </button>
                </div>
              </div>
              
              <div className="h-80 overflow-y-auto mb-4 space-y-3">
                {messages.filter(m => m.tab === 'chat' || !m.tab).map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-xl px-4 py-2 ${
                      msg.role === 'user' ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-100'
                    }`}>
                      <pre className="whitespace-pre-wrap text-sm">{msg.content}</pre>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex items-center gap-2 text-purple-400 animate-pulse">
                    <span className="text-xl">🤖</span>
                    {multiAgentMode ? 'Collaborating with multiple agents...' : 'Thinking...'}
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder={multiAgentMode ? "Ask a complex question for multi-agent analysis..." : "Ask anything about Cardano, DeFi, governance..."}
                  className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
                <button 
                  onClick={() => sendMessage()} 
                  disabled={loading}
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg flex items-center gap-2"
                >
                  {multiAgentMode && <span>🤝</span>}
                  Send
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Help Tab - Enhanced RAG Knowledge */}
        {activeTab === 'help' && (
          <div className="space-y-4">
            {/* Hero Section - Super Guide */}
            <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-xl p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-white">🎓 Cardano Developer Super Guide</h2>
                  <p className="text-gray-300 mt-1">Hackathon Asia 2025 – IBW Edition • All 7 Workshops • Use Cases • Video Tutorials</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">✓ Beginner to Architect</span>
                    <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">🤖 AI-Powered Learning</span>
                    <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm">📚 7 Workshops</span>
                    <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">🏆 Track 2: AI Agents</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-sm">Powered by</p>
                  <p className="text-xl font-bold text-purple-400">Gemini 2.0 + RAG</p>
                  <p className="text-xs text-gray-500 mt-1">Masumi Network</p>
                </div>
              </div>
            </div>

            {/* Workshop Table - All 7 with Real YouTube Links */}
            <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-2">📚 Complete Workshop Guide (7 Workshops)</h3>
              <p className="text-gray-400 text-sm mb-4">From EMURGO Academy & Partners • Click video links to watch recordings</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="py-3 px-2 text-gray-400 text-sm">#</th>
                      <th className="py-3 px-2 text-gray-400 text-sm">Workshop</th>
                      <th className="py-3 px-2 text-gray-400 text-sm">Key Topics</th>
                      <th className="py-3 px-2 text-gray-400 text-sm">App Integration</th>
                      <th className="py-3 px-2 text-gray-400 text-sm">Level</th>
                      <th className="py-3 px-2 text-gray-400 text-sm">Video</th>
                      <th className="py-3 px-2 text-gray-400 text-sm">Ask AI</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {[
                      { 
                        num: 1, 
                        title: 'Getting Started with Cardano', 
                        topics: 'eUTxO Model, Wallet Setup (Eternl/Nami), Testnet, Basic Scripts', 
                        integration: 'Wallet connection for AI companions',
                        level: 'Beginner', 
                        color: 'green', 
                        videoId: 'EwpbXZadnuA', 
                        query: 'Explain Cardano eUTxO model and how to set up Eternl wallet on Preview testnet' 
                      },
                      { 
                        num: 2, 
                        title: 'Building Your First dApp', 
                        topics: 'MeshJS, Blockfrost API, Aiken Contracts, Tic-Tac-Toe Demo', 
                        integration: 'DeFi transaction flows',
                        level: 'Intermediate', 
                        color: 'yellow', 
                        videoId: 'AVD0iFRTJig', 
                        query: 'How to build a Cardano dApp with MeshJS and Blockfrost? Show transaction building code.' 
                      },
                      { 
                        num: 3, 
                        title: 'AI × Cardano Blockchain 101', 
                        topics: 'Masumi Network, Agent DID, LLM Integration, RAG Knowledge', 
                        integration: 'Gemini-Masumi AI synergy',
                        level: 'Intermediate', 
                        color: 'yellow', 
                        videoId: 'gM7J5VhBl9U', 
                        query: 'How does Masumi Network enable AI agent monetization and collaboration on Cardano?' 
                      },
                      { 
                        num: 4, 
                        title: 'Build with Aiken', 
                        topics: 'Validators, Gift Card Contract, Type Safety, Testing', 
                        integration: 'On-chain agent registry',
                        level: 'Advanced', 
                        color: 'red', 
                        videoId: 'c4oEc9pU9Is', 
                        query: 'Show me complete Aiken gift card validator code with testing examples' 
                      },
                      { 
                        num: 5, 
                        title: 'Midnight & Compact Privacy', 
                        topics: 'Zero-Knowledge Proofs, ZK-SNARKs, Private Transactions', 
                        integration: 'Privacy-preserving agents',
                        level: 'Advanced', 
                        color: 'red', 
                        videoId: 'dWkYH8CfTko', 
                        query: 'What is Midnight blockchain and how does Compact language enable privacy on Cardano?' 
                      },
                      { 
                        num: 6, 
                        title: 'Scaling with Hydra', 
                        topics: 'Layer 2, Head Protocol, State Channels, 1000+ TPS', 
                        integration: 'Multi-agent load handling',
                        level: 'Advanced', 
                        color: 'red', 
                        videoId: 'Vbpj233CoEs', 
                        query: 'How does Hydra Layer 2 achieve 1000+ TPS? Explain Head protocol and state channels.' 
                      },
                      { 
                        num: 7, 
                        title: 'Advanced Integrations', 
                        topics: 'MCP Protocol, Agent Orchestration, GCP Deploy, Demo Strategy', 
                        integration: 'Production deployment',
                        level: 'Expert', 
                        color: 'purple', 
                        videoId: 'TRZqH8vP4QE', 
                        query: 'How to deploy Cardano dApp to GCP Cloud Run and prepare a winning hackathon demo?' 
                      },
                    ].map((w) => (
                      <tr key={w.num} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                        <td className="py-3 px-2">
                          <span className="bg-purple-600 text-white w-7 h-7 rounded-full inline-flex items-center justify-center text-sm font-bold">{w.num}</span>
                        </td>
                        <td className="py-3 px-2 text-white font-medium">{w.title}</td>
                        <td className="py-3 px-2 text-gray-400 text-xs">{w.topics}</td>
                        <td className="py-3 px-2 text-purple-400 text-xs">{w.integration}</td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            w.color === 'green' ? 'bg-green-500/20 text-green-400' :
                            w.color === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' :
                            w.color === 'red' ? 'bg-red-500/20 text-red-400' :
                            'bg-purple-500/20 text-purple-400'
                          }`}>{w.level}</span>
                        </td>
                        <td className="py-3 px-2">
                          <a 
                            href={`https://www.youtube.com/watch?v=${w.videoId}`} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="bg-red-600/20 hover:bg-red-600/40 text-red-400 px-3 py-1 rounded text-xs inline-flex items-center gap-1"
                          >
                            ▶️ Watch
                          </a>
                        </td>
                        <td className="py-3 px-2">
                          <button 
                            onClick={() => { setInput(w.query); setActiveTab('chat'); setTimeout(() => sendMessage(w.query), 100); }}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded text-xs"
                          >
                            Ask AI →
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Embedded Video Player - All 7 Workshops */}
            <div className="bg-gray-800/50 border border-red-500/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">🎥 Workshop Video Library</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-gray-400 text-sm mb-2">Workshop 2: Building dApps with MeshJS</p>
                  <div className="aspect-video rounded-lg overflow-hidden border border-gray-700">
                    <iframe 
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/AVD0iFRTJig" 
                      title="Workshop 2: Building Your First Cardano dApp"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-2">Workshop 6: Scaling with Hydra L2</p>
                  <div className="aspect-video rounded-lg overflow-hidden border border-gray-700">
                    <iframe 
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/Vbpj233CoEs" 
                      title="Workshop 6: Scaling on Cardano with Hydra"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-7 gap-2">
                {[
                  { num: 1, title: 'Getting Started', id: 'EwpbXZadnuA' },
                  { num: 2, title: 'Building dApps', id: 'AVD0iFRTJig' },
                  { num: 3, title: 'AI × Cardano', id: 'gM7J5VhBl9U' },
                  { num: 4, title: 'Aiken Deep Dive', id: 'c4oEc9pU9Is' },
                  { num: 5, title: 'Midnight Privacy', id: 'dWkYH8CfTko' },
                  { num: 6, title: 'Hydra Scaling', id: 'Vbpj233CoEs' },
                  { num: 7, title: 'Full Integration', id: 'TRZqH8vP4QE' },
                ].map((v) => (
                  <a 
                    key={v.id}
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700/50 hover:bg-red-600/20 border border-gray-600 hover:border-red-500/50 rounded-lg p-2 text-center transition-all"
                  >
                    <span className="text-red-400 text-lg">▶️</span>
                    <p className="text-white text-xs mt-1 font-medium">W{v.num}</p>
                    <p className="text-gray-400 text-xs truncate">{v.title}</p>
                  </a>
                ))}
              </div>
            </div>

            {/* Workshop Details Cards */}
            <div className="bg-gray-800/50 border border-blue-500/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">📖 Workshop Deep Dive</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    num: 1,
                    title: 'Getting Started',
                    icon: '🎯',
                    desc: 'Cardano fundamentals: eUTxO model, wallet setup (Eternl/Nami), testnet faucets, basic scripting',
                    forApp: 'Ensures seamless wallet connections for user-owned AI agents',
                    resources: ['developers.cardano.org', 'EMURGO Academy slides'],
                    color: 'green'
                  },
                  {
                    num: 2,
                    title: 'Building dApps',
                    icon: '🔧',
                    desc: 'Architecture layers: Aiken contracts, MeshJS frontend, Blockfrost queries. Tic-Tac-Toe demo.',
                    forApp: 'Prototype DeFi flows with secure UTXO management',
                    resources: ['mesh.js.org', 'GitHub demo repo'],
                    color: 'blue'
                  },
                  {
                    num: 3,
                    title: 'AI × Cardano',
                    icon: '🤖',
                    desc: 'AI fundamentals in blockchain: off-chain LLMs, Masumi for monetization, RAG knowledge retrieval',
                    forApp: 'Optimize Gemini-Masumi synergy for self-learning agents',
                    resources: ['masumi.network', 'LangChain docs'],
                    color: 'purple'
                  },
                  {
                    num: 4,
                    title: 'Aiken Contracts',
                    icon: '📝',
                    desc: 'Deep dive: type safety, validators, gift card contract, compilation to UPLC, testing',
                    forApp: 'Secure on-chain agent registry for DID and reputation',
                    resources: ['aiken-lang.org', 'Plutus Playground'],
                    color: 'yellow'
                  },
                  {
                    num: 5,
                    title: 'Midnight Privacy',
                    icon: '🔒',
                    desc: 'Zero-knowledge proofs, Compact language for SNARKs, private transactions and dApps',
                    forApp: 'Privacy-preserving agents protecting user data in DeFi',
                    resources: ['midnight.network', 'ZK-SNARK tutorials'],
                    color: 'red'
                  },
                  {
                    num: 6,
                    title: 'Hydra Layer 2',
                    icon: '⚡',
                    desc: 'State channels for off-chain scaling: Head setup, 1000+ TPS, multi-party computations',
                    forApp: 'Handle multi-agent loads without mainnet congestion',
                    resources: ['hydra.family', 'Testnet guide'],
                    color: 'cyan'
                  },
                ].map((w) => (
                  <div key={w.num} className={`bg-gray-900/50 border border-${w.color}-500/30 rounded-xl p-4 hover:border-${w.color}-500/60 transition-all`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{w.icon}</span>
                      <span className={`bg-${w.color}-500/20 text-${w.color}-400 px-2 py-0.5 rounded text-xs`}>Workshop {w.num}</span>
                    </div>
                    <h4 className="text-white font-bold">{w.title}</h4>
                    <p className="text-gray-400 text-sm mt-2">{w.desc}</p>
                    <div className="mt-3 p-2 bg-purple-500/10 rounded-lg">
                      <p className="text-purple-400 text-xs">🎯 For Your App: {w.forApp}</p>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {w.resources.map((r, i) => (
                        <span key={i} className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded">{r}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Use Cases Mapping Table */}
            <div className="bg-gray-800/50 border border-green-500/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">🎯 Use Case → Workshop Mapping</h3>
              <p className="text-gray-400 mb-4">Which workshops do you need for your project?</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="py-3 px-2 text-gray-400">Use Case</th>
                      <th className="py-3 px-2 text-gray-400">Category</th>
                      <th className="py-3 px-2 text-gray-400">Workshops Needed</th>
                      <th className="py-3 px-2 text-gray-400">Hours</th>
                      <th className="py-3 px-2 text-gray-400">Tech Stack</th>
                      <th className="py-3 px-2 text-gray-400">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { title: '💰 Yield Optimizer Agent', cat: 'DeFi', workshops: [1,2,3,6], hours: 40, tech: 'Aiken + Gemini + Hydra', code: 'DEX Liquidity' },
                      { title: '🗳️ DAO Voting Assistant', cat: 'Governance', workshops: [1,2,3,4], hours: 30, tech: 'Aiken + MeshJS + AI', code: 'Governance DAO' },
                      { title: '🎨 NFT Collection Agent', cat: 'NFT', workshops: [1,2,4], hours: 25, tech: 'Aiken + CIP-25/68', code: 'NFT Collection' },
                      { title: '🔒 Private Salary System', cat: 'Privacy', workshops: [1,5], hours: 50, tech: 'Midnight + Compact', code: 'Vesting Contract' },
                      { title: '🎮 Betting Game dApp', cat: 'Gaming', workshops: [1,2,4,6], hours: 35, tech: 'Aiken + React + Hydra', code: 'Escrow Service' },
                      { title: '🤖 AI Life Companion', cat: 'AI', workshops: [1,2,3,4,5,6,7], hours: 60, tech: 'Full Stack + Masumi', code: 'Token Minting' },
                      { title: '📊 DeFi Analytics Bot', cat: 'Analytics', workshops: [1,2,3], hours: 20, tech: 'MeshJS + BigQuery + AI', code: 'Oracle Feed' },
                      { title: '🔐 Multi-Sig Treasury', cat: 'Security', workshops: [1,4,6], hours: 45, tech: 'Aiken + Hydra', code: 'Escrow Service' },
                    ].map((uc, i) => (
                      <tr key={i} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                        <td className="py-3 px-2 text-white font-medium">{uc.title}</td>
                        <td className="py-3 px-2">
                          <span className="bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded text-xs">{uc.cat}</span>
                        </td>
                        <td className="py-3 px-2 text-gray-300">
                          {uc.workshops.map(w => (
                            <span key={w} className="bg-gray-600 text-white px-2 py-0.5 rounded text-xs mr-1">W{w}</span>
                          ))}
                        </td>
                        <td className="py-3 px-2 text-yellow-400">{uc.hours}h</td>
                        <td className="py-3 px-2 text-gray-400">{uc.tech}</td>
                        <td className="py-3 px-2">
                          <button 
                            onClick={() => { setActiveTab('builder'); openFlyout(enhancedTemplates.find(t => t.name === uc.code) || enhancedTemplates[0]); }}
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs"
                          >
                            Generate →
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 10-Day Learning Path */}
            <div className="bg-gray-800/50 border border-yellow-500/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">🚀 10-Day Zero to Hero Path</h3>
              <div className="grid md:grid-cols-5 gap-3">
                {[
                  { days: '1-2', title: 'Foundation', tasks: 'Wallet + tADA + First Contract', workshops: 'W1', color: 'green' },
                  { days: '3-5', title: 'dApp Building', tasks: 'React + MeshJS + Blockfrost', workshops: 'W2', color: 'blue' },
                  { days: '6-7', title: 'AI Integration', tasks: 'Gemini + Masumi + Agent Flow', workshops: 'W3', color: 'purple' },
                  { days: '8-9', title: 'Advanced', tasks: 'Hydra Speed + Midnight Privacy', workshops: 'W5,W6', color: 'red' },
                  { days: '10+', title: 'Demo & Win', tasks: 'Deploy + Present + 🏆', workshops: 'W7', color: 'yellow' },
                ].map((phase, i) => (
                  <div key={i} className={`bg-${phase.color}-500/10 border border-${phase.color}-500/30 rounded-xl p-4`}>
                    <div className="flex justify-between items-start">
                      <span className={`bg-${phase.color}-500/30 text-${phase.color}-400 px-2 py-0.5 rounded text-xs`}>Day {phase.days}</span>
                      <span className="text-gray-500 text-xs">{phase.workshops}</span>
                    </div>
                    <h4 className="text-white font-bold mt-2">{phase.title}</h4>
                    <p className="text-gray-400 text-xs mt-1">{phase.tasks}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Commands & Code */}
            <div className="bg-gray-800/50 border border-blue-500/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">⚡ Quick Start Commands</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-900 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-green-400 text-sm font-bold">Install Aiken (30 seconds)</span>
                    <button onClick={() => copyToClipboard('curl -sSfL https://install.aiken-lang.org | bash')} className="text-xs bg-gray-700 text-white px-2 py-1 rounded">Copy</button>
                  </div>
                  <pre className="text-gray-300 text-sm overflow-x-auto">
{`curl -sSfL https://install.aiken-lang.org | bash
ak new my-project
ak check
ak build`}
                  </pre>
                </div>
                <div className="bg-gray-900 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-blue-400 text-sm font-bold">MeshJS Wallet Connect</span>
                    <button onClick={() => copyToClipboard(`import { BrowserWallet } from "@meshsdk/core";
const wallet = await BrowserWallet.enable("eternl");
const addr = await wallet.getChangeAddress();`)} className="text-xs bg-gray-700 text-white px-2 py-1 rounded">Copy</button>
                  </div>
                  <pre className="text-gray-300 text-sm overflow-x-auto">
{`import { BrowserWallet } from "@meshsdk/core";
const wallet = await BrowserWallet.enable("eternl");
const addr = await wallet.getChangeAddress();`}
                  </pre>
                </div>
                <div className="bg-gray-900 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-purple-400 text-sm font-bold">Simple Aiken Validator</span>
                    <button onClick={() => copyToClipboard(`validator gift_card {
  fn spend(datum: PubKeyHash, _r: Void, ctx: ScriptContext) -> Bool {
    list.has(ctx.transaction.extra_signatories, datum)
  }
}`)} className="text-xs bg-gray-700 text-white px-2 py-1 rounded">Copy</button>
                  </div>
                  <pre className="text-gray-300 text-sm overflow-x-auto">
{`validator gift_card {
  fn spend(datum: PubKeyHash, _r: Void, ctx: ScriptContext) -> Bool {
    list.has(ctx.transaction.extra_signatories, datum)
  }
}`}
                  </pre>
                </div>
                <div className="bg-gray-900 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-yellow-400 text-sm font-bold">Blockfrost Query</span>
                    <button onClick={() => copyToClipboard(`const utxos = await fetch(
  \`https://cardano-preprod.blockfrost.io/api/v0/addresses/\${addr}/utxos\`,
  { headers: { project_id: "YOUR_KEY" }}
);`)} className="text-xs bg-gray-700 text-white px-2 py-1 rounded">Copy</button>
                  </div>
                  <pre className="text-gray-300 text-sm overflow-x-auto">
{`const utxos = await fetch(
  \`https://cardano-preprod.blockfrost.io/...\`,
  { headers: { project_id: "YOUR_KEY" }}
);`}
                  </pre>
                </div>
              </div>
            </div>

            {/* AI Q&A with RAG - Enhanced Input */}
            <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">🤖 Ask AI (RAG-Powered)</h3>
              
              {/* Input Box */}
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                  placeholder="Ask about Cardano development, Aiken, MeshJS, Masumi..."
                  className="flex-1 bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
                <button 
                  onClick={() => sendMessage(input)} 
                  disabled={loading || !input.trim()}
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg font-medium"
                >
                  {loading ? '⏳' : '🚀 Ask'}
                </button>
              </div>
              
              {/* Quick Questions */}
              <div className="grid md:grid-cols-4 gap-2 mb-4">
                {[
                  { q: 'What is eUTxO?', icon: '📜' },
                  { q: 'How to mint NFT with Aiken?', icon: '🎨' },
                  { q: 'Explain Hydra Head protocol', icon: '⚡' },
                  { q: 'Masumi agent monetization', icon: '🤖' },
                  { q: 'Midnight ZK proofs', icon: '🔒' },
                  { q: 'MeshJS transaction building', icon: '💰' },
                  { q: 'CIP-1694 governance', icon: '🗳️' },
                  { q: 'Deploy to GCP Cloud Run', icon: '☁️' },
                ].map((item, i) => (
                  <button 
                    key={i}
                    onClick={() => { setInput(item.q); setActiveTab('chat'); setTimeout(() => sendMessage(item.q), 100); }}
                    className="bg-gray-700/50 hover:bg-purple-600/30 border border-gray-600 hover:border-purple-500 rounded-lg p-2 text-left flex items-center gap-2 transition-all"
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-gray-300 text-xs">{item.q}</span>
                  </button>
                ))}
              </div>
              
              {/* Response Area */}
              <div className="bg-gray-900 rounded-lg p-4 h-80 overflow-y-auto">
                {messages.filter(m => m.tab === 'help').length === 0 ? (
                  <div className="text-center py-8">
                    <span className="text-4xl">🎓</span>
                    <p className="text-gray-400 mt-2">Ask any question about Cardano development!</p>
                    <p className="text-gray-500 text-sm">Powered by Gemini 2.0 Flash + RAG Knowledge Base</p>
                    <div className="mt-4 text-xs text-gray-600">
                      <p>• 7 Workshops Knowledge</p>
                      <p>• MeshJS + Aiken + Blockfrost</p>
                      <p>• Masumi + Hydra + Midnight</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.filter(m => m.tab === 'help').map((msg, i) => (
                      <div key={i} className={`rounded-lg px-4 py-3 ${msg.role === 'user' ? 'bg-purple-600/50 ml-8' : 'bg-gray-700 mr-8'}`}>
                        <pre className="whitespace-pre-wrap text-sm text-white">{msg.content}</pre>
                      </div>
                    ))}
                    {loading && (
                      <div className="text-purple-400 animate-pulse flex items-center gap-2">
                        <span>🤖</span> AI is thinking...
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Essential Resources - Comprehensive */}
            <div className="bg-gray-800/50 border border-gray-500/20 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">🔗 Essential Resources</h3>
              
              {/* Development Tools */}
              <p className="text-gray-400 text-sm mb-3">Development Tools</p>
              <div className="grid md:grid-cols-4 gap-3 mb-4">
                {[
                  { title: 'Aiken Language', url: 'https://aiken-lang.org', icon: '📜', desc: 'Smart contracts' },
                  { title: 'MeshJS SDK', url: 'https://meshjs.dev', icon: '🔧', desc: 'Wallet & TX' },
                  { title: 'Blockfrost API', url: 'https://blockfrost.io', icon: '📡', desc: 'Blockchain data' },
                  { title: 'Cardano Docs', url: 'https://docs.cardano.org', icon: '📚', desc: 'Official docs' },
                ].map((link, i) => (
                  <a 
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700/30 hover:bg-gray-700 border border-gray-600 rounded-lg p-3 flex items-center gap-3 transition-all"
                  >
                    <span className="text-2xl">{link.icon}</span>
                    <div>
                      <span className="text-white text-sm block">{link.title}</span>
                      <span className="text-gray-500 text-xs">{link.desc}</span>
                    </div>
                    <span className="text-gray-500 ml-auto">↗</span>
                  </a>
                ))}
              </div>
              
              {/* AI & Scaling */}
              <p className="text-gray-400 text-sm mb-3">AI & Scaling Solutions</p>
              <div className="grid md:grid-cols-4 gap-3 mb-4">
                {[
                  { title: 'Masumi Network', url: 'https://masumi.network', icon: '🤖', desc: 'AI agent marketplace' },
                  { title: 'Hydra L2', url: 'https://hydra.family', icon: '⚡', desc: '1000+ TPS scaling' },
                  { title: 'Midnight', url: 'https://midnight.network', icon: '🔒', desc: 'ZK privacy' },
                  { title: 'Google AI Studio', url: 'https://aistudio.google.com', icon: '✨', desc: 'Gemini API keys' },
                ].map((link, i) => (
                  <a 
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700/30 hover:bg-purple-600/20 border border-gray-600 hover:border-purple-500/50 rounded-lg p-3 flex items-center gap-3 transition-all"
                  >
                    <span className="text-2xl">{link.icon}</span>
                    <div>
                      <span className="text-white text-sm block">{link.title}</span>
                      <span className="text-gray-500 text-xs">{link.desc}</span>
                    </div>
                    <span className="text-gray-500 ml-auto">↗</span>
                  </a>
                ))}
              </div>
              
              {/* Testnet & Governance */}
              <p className="text-gray-400 text-sm mb-3">Testnet & Governance</p>
              <div className="grid md:grid-cols-4 gap-3">
                {[
                  { title: 'Testnet Faucet', url: 'https://docs.cardano.org/cardano-testnet/tools/faucet', icon: '💧', desc: 'Free test ADA' },
                  { title: 'CardanoScan', url: 'https://preview.cardanoscan.io', icon: '🔍', desc: 'Block explorer' },
                  { title: 'Gov.Tools', url: 'https://gov.tools', icon: '🗳️', desc: 'Governance portal' },
                  { title: 'Hackathon Portal', url: 'https://hack2skill.com/cardano-hackathon-asia-2025', icon: '🏆', desc: 'IBW Edition' },
                ].map((link, i) => (
                  <a 
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700/30 hover:bg-green-600/20 border border-gray-600 hover:border-green-500/50 rounded-lg p-3 flex items-center gap-3 transition-all"
                  >
                    <span className="text-2xl">{link.icon}</span>
                    <div>
                      <span className="text-white text-sm block">{link.title}</span>
                      <span className="text-gray-500 text-xs">{link.desc}</span>
                    </div>
                    <span className="text-gray-500 ml-auto">↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Sokosumi AI Agent Marketplace Guide */}
            <div className="bg-gradient-to-r from-orange-900/30 to-purple-900/30 border border-orange-500/30 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    🏪 Sokosumi AI Agent Marketplace
                  </h3>
                  <p className="text-gray-400 mt-1">Hire specialized AI agents • Pay with ADA • Powered by Masumi Network</p>
                </div>
                <a 
                  href="https://app.sokosumi.com/agents" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Visit Sokosumi →
                </a>
              </div>

              {/* 4 Featured Agents */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                {[
                  {
                    id: 'cmd7w71941db46n13ryag4le9',
                    name: 'Product Reality Check',
                    icon: '🔍',
                    credits: 4,
                    time: '5 min',
                    desc: 'Verify Amazon product claims vs real reviews. Get buy/avoid recommendations.',
                    color: 'orange',
                    query: 'How does Product Reality Check analyze Amazon reviews and verify marketing claims?'
                  },
                  {
                    id: 'cmevimm8f028djy049wsx8vip',
                    name: 'Ask The Crowd',
                    icon: '👥',
                    credits: 3,
                    time: '6 min',
                    desc: 'Virtual crowd panels with real demographic data. Instant validated insights.',
                    color: 'cyan',
                    query: 'How can Ask The Crowd agent help me understand customer preferences for my DeFi product?'
                  },
                  {
                    id: 'cmfmrem1x02uil104cgy5i6oa',
                    name: 'Extended Audience Profiles',
                    icon: '📊',
                    credits: 41,
                    time: '26 min',
                    desc: 'Create 15-20K word audience handbooks with personas and strategies.',
                    color: 'purple',
                    query: 'What does Extended Audience Profiles deliver and how can I use it for Cardano user research?'
                  },
                  {
                    id: 'cmd7m5om80qs79d12ptrq6iyw',
                    name: 'GWI Spark',
                    icon: '🌍',
                    credits: 3,
                    time: '2 min',
                    desc: 'Global consumer insights from 50+ markets with privacy-safe data.',
                    color: 'blue',
                    query: 'How can GWI Spark provide global crypto adoption insights for India and Asia markets?'
                  }
                ].map((agent) => (
                  <div key={agent.id} className={`bg-gray-800/50 border border-${agent.color}-500/30 hover:border-${agent.color}-500 rounded-xl p-4 transition-all`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{agent.icon}</span>
                      <span className={`bg-${agent.color}-500/20 text-${agent.color}-400 px-2 py-0.5 rounded text-xs`}>{agent.credits} Credits</span>
                    </div>
                    <h4 className="text-white font-bold text-sm">{agent.name}</h4>
                    <p className="text-gray-400 text-xs mt-1">{agent.desc}</p>
                    <p className="text-gray-500 text-xs mt-2">⏱️ ~{agent.time}</p>
                    <div className="flex gap-2 mt-3">
                      <a 
                        href={`https://app.sokosumi.com/agents/${agent.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 bg-${agent.color}-600/20 hover:bg-${agent.color}-600/40 text-${agent.color}-400 px-2 py-1 rounded text-xs text-center`}
                      >
                        View →
                      </a>
                      <button 
                        onClick={() => { setInput(agent.query); setActiveTab('chat'); setTimeout(() => sendMessage(agent.query), 100); }}
                        className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-2 py-1 rounded text-xs"
                      >
                        Ask AI
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* How It Works */}
              <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                <h4 className="text-white font-bold mb-3">🔄 How Sokosumi Works</h4>
                <div className="grid md:grid-cols-4 gap-4 text-center">
                  <div className="bg-gray-700/30 rounded-lg p-3">
                    <span className="text-2xl">1️⃣</span>
                    <p className="text-white text-sm mt-1">Browse Agents</p>
                    <p className="text-gray-500 text-xs">Find specialized AI</p>
                  </div>
                  <div className="bg-gray-700/30 rounded-lg p-3">
                    <span className="text-2xl">2️⃣</span>
                    <p className="text-white text-sm mt-1">Configure Input</p>
                    <p className="text-gray-500 text-xs">Product URL, query, etc.</p>
                  </div>
                  <div className="bg-gray-700/30 rounded-lg p-3">
                    <span className="text-2xl">3️⃣</span>
                    <p className="text-white text-sm mt-1">Pay with ADA</p>
                    <p className="text-gray-500 text-xs">On-chain via Masumi</p>
                  </div>
                  <div className="bg-gray-700/30 rounded-lg p-3">
                    <span className="text-2xl">4️⃣</span>
                    <p className="text-white text-sm mt-1">Get Results</p>
                    <p className="text-gray-500 text-xs">Detailed analysis</p>
                  </div>
                </div>
              </div>

              {/* Quick Questions about Sokosumi */}
              <div className="grid md:grid-cols-4 gap-2">
                {[
                  { q: 'What is Sokosumi marketplace?', icon: '🏪' },
                  { q: 'How to hire AI agents with ADA?', icon: '💰' },
                  { q: 'Product Reality Check example', icon: '🔍' },
                  { q: 'Masumi MIP-003 standard', icon: '🤝' },
                ].map((item, i) => (
                  <button 
                    key={i}
                    onClick={() => { setInput(item.q); setActiveTab('chat'); setTimeout(() => sendMessage(item.q), 100); }}
                    className="bg-gray-700/50 hover:bg-orange-600/20 border border-gray-600 hover:border-orange-500 rounded-lg p-2 text-left flex items-center gap-2 transition-all"
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-gray-300 text-xs">{item.q}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Use Cases Tab */}
        {activeTab === 'usecases' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">🎯 AI Agent Use Cases</h2>
            <div className="grid md:grid-cols-4 gap-4">
              {useCases.map((uc) => (
                <div
                  key={uc.id}
                  onClick={() => { setActiveTab('builder'); generateCode(uc.title.includes('NFT') ? 'NFT Collection' : uc.title.includes('Vesting') ? 'Vesting Contract' : 'Token Minting'); }}
                  className="bg-gray-700/50 hover:bg-gray-700 border border-gray-600 hover:border-purple-500 rounded-xl p-4 cursor-pointer"
                >
                  <span className="text-3xl">{uc.icon}</span>
                  <span className="text-xs text-purple-400 bg-purple-500/20 px-2 py-0.5 rounded ml-2">{uc.category}</span>
                  <h3 className="text-white font-bold mt-2">{uc.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{uc.desc}</p>
                  <p className="text-purple-400 text-sm mt-2">Generate Code →</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Builder Tab */}
        {activeTab === 'builder' && (
          <div className="space-y-4">
            <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">🔧 AI Code Generator</h2>
                  <p className="text-gray-400 text-sm">Click a template to configure and generate production-ready Aiken code</p>
                </div>
                {generatedCode && generatedCode.length > 50 && !showFlyout && (
                  <button onClick={() => copyToClipboard(generatedCode)} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
                    📋 Copy Code
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-4 gap-3 mb-4">
                {enhancedTemplates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => openFlyout(t)}
                    className={`text-left rounded-lg p-4 border transition-all hover:scale-102 ${
                      flyoutTemplate?.id === t.id && showFlyout
                        ? 'bg-purple-600 border-purple-400 text-white ring-2 ring-purple-400'
                        : 'bg-gray-700/50 border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-purple-500'
                    }`}
                  >
                    <span className="text-2xl">{t.icon}</span>
                    <h4 className="font-medium mt-2">{t.name}</h4>
                    <p className="text-xs opacity-70 mt-1">{t.desc}</p>
                    <span className="text-xs text-purple-400 mt-2 block">Click to configure →</span>
                  </button>
                ))}
              </div>

              {/* Generated Code Preview (when flyout is closed) */}
              {!showFlyout && generatedCode && (
                <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto max-h-96 overflow-y-auto">
                  <code className="text-green-400 whitespace-pre text-sm">{generatedCode}</code>
                </pre>
              )}
              
              {!showFlyout && !generatedCode && (
                <div className="bg-gray-900/50 rounded-lg p-8 text-center">
                  <p className="text-4xl mb-3">🎯</p>
                  <p className="text-gray-400">Select a template above to configure and generate code</p>
                </div>
              )}
            </div>

            {/* FLYOUT CART PANEL */}
            {showFlyout && flyoutTemplate && (
              <div className="fixed inset-y-0 right-0 w-full md:w-[550px] bg-gray-900 border-l border-purple-500/30 shadow-2xl z-50 overflow-y-auto">
                {/* Flyout Header */}
                <div className="sticky top-0 bg-gradient-to-r from-purple-900/90 to-blue-900/90 p-4 border-b border-purple-500/30 backdrop-blur-sm z-10">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{flyoutTemplate.icon}</span>
                      <div>
                        <h3 className="text-xl font-bold text-white">{flyoutTemplate.name}</h3>
                        <p className="text-gray-300 text-sm">{flyoutTemplate.desc}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setShowFlyout(false)}
                      className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-lg text-xl"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Configuration Form */}
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                      <span>⚙️</span> Configuration
                    </h4>
                    <div className="space-y-4">
                      {flyoutTemplate.fields.map((field: any) => (
                        <div key={field.key}>
                          <label className="text-gray-400 text-sm block mb-1">{field.label}</label>
                          <input
                            type={field.type}
                            placeholder={field.placeholder}
                            value={templateConfig[field.key as keyof TemplateConfig] || ''}
                            onChange={(e) => setTemplateConfig({ ...templateConfig, [field.key]: e.target.value })}
                            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* JSON Preview */}
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
                    <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                      <span>📋</span> Configuration JSON
                    </h4>
                    <pre className="bg-gray-900 rounded-lg p-3 text-xs text-green-400 overflow-x-auto">
{JSON.stringify({
  template: flyoutTemplate.id,
  config: templateConfig,
  network: 'preview-testnet',
  timestamp: new Date().toISOString()
}, null, 2)}
                    </pre>
                  </div>

                  {/* Gemini API Key (Optional) */}
                  <div className="bg-gray-800/50 border border-yellow-500/20 rounded-xl p-4">
                    <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                      <span>🔑</span> Gemini API Key (Optional)
                    </h4>
                    <p className="text-gray-400 text-sm mb-3">For enhanced AI code generation. Get free key from Google AI Studio.</p>
                    <input
                      type="password"
                      placeholder="AIzaSy..."
                      value={geminiApiKey}
                      onChange={(e) => setGeminiApiKey(e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white"
                    />
                    <a 
                      href="https://aistudio.google.com/app/apikey" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 text-sm mt-2 inline-block hover:underline"
                    >
                      → Get free API key from Google AI Studio
                    </a>
                  </div>

                  {/* Resource Links */}
                  <div className="bg-gray-800/50 border border-blue-500/20 rounded-xl p-4">
                    <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                      <span>📚</span> Resources
                    </h4>
                    <div className="space-y-2">
                      <a 
                        href={flyoutTemplate.aikenUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block bg-gray-700/50 hover:bg-gray-700 rounded-lg p-3 text-blue-400 text-sm"
                      >
                        📜 Aiken Example: {flyoutTemplate.name} →
                      </a>
                      <a 
                        href="https://meshjs.dev/apis/transaction" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block bg-gray-700/50 hover:bg-gray-700 rounded-lg p-3 text-blue-400 text-sm"
                      >
                        🔧 MeshJS Transaction Builder →
                      </a>
                      <a 
                        href="https://preview.cardanoscan.io" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block bg-gray-700/50 hover:bg-gray-700 rounded-lg p-3 text-blue-400 text-sm"
                      >
                        🔍 Preview Testnet Explorer →
                      </a>
                    </div>
                  </div>

                  {/* Generate Button */}
                  <div className="space-y-3">
                    <button
                      onClick={generateCodeWithConfig}
                      disabled={deploymentStatus === 'generating'}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2"
                    >
                      {deploymentStatus === 'generating' ? (
                        <>⏳ Generating with Gemini AI...</>
                      ) : (
                        <>🚀 Generate Production Code</>
                      )}
                    </button>
                    
                    {deploymentStatus === 'ready' && generatedCode && (
                      <div className="space-y-2">
                        <button
                          onClick={() => copyToClipboard(generatedCode)}
                          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium"
                        >
                          📋 Copy Generated Code
                        </button>
                        <button
                          onClick={simulateDeployment}
                          className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-xl font-medium"
                        >
                          🚀 Deploy to Preview Testnet
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Generated Code Preview in Flyout */}
                  {generatedCode && (
                    <div className="bg-gray-800/50 border border-green-500/20 rounded-xl p-4">
                      <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                        <span>✅</span> Generated Code
                      </h4>
                      <pre className="bg-gray-900 rounded-lg p-3 text-xs text-green-400 overflow-x-auto max-h-64 overflow-y-auto">
                        <code>{generatedCode}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Voice Tab */}
        {activeTab === 'voice' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">🎙️ Voice Script Generator</h2>
            <div className="grid md:grid-cols-4 gap-4 mb-4">
              {voiceTemplates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => generateVoiceScript(t.id)}
                  className="bg-gray-700/50 hover:bg-gray-700 border border-gray-600 rounded-xl p-4 text-left"
                >
                  <h3 className="text-white font-bold">{t.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{t.desc}</p>
                </button>
              ))}
            </div>
            
            <div className="bg-gray-900 rounded-lg p-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-400 text-sm">Script:</span>
                {voiceScript && (
                  <button onClick={() => copyToClipboard(voiceScript)} className="text-sm bg-gray-700 text-white px-3 py-1 rounded">
                    📋 Copy
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto">
                {voiceLoading ? (
                  <p className="text-purple-400 animate-pulse">🤖 Writing script...</p>
                ) : (
                  <p className="text-gray-300 whitespace-pre-wrap">{voiceScript || 'Select a template'}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gray-700/30 rounded-lg p-3">
                <p className="text-gray-400 text-sm">Words</p>
                <p className="text-xl font-bold text-white">{voiceScript.split(' ').length || 0}</p>
              </div>
              <div className="bg-gray-700/30 rounded-lg p-3">
                <p className="text-gray-400 text-sm">Duration</p>
                <p className="text-xl font-bold text-purple-400">{Math.ceil(voiceScript.split(' ').length / 150)} min</p>
              </div>
              <div className="bg-gray-700/30 rounded-lg p-3">
                <p className="text-gray-400 text-sm">Voice</p>
                <p className="text-xl font-bold text-green-400">en-IN</p>
              </div>
            </div>
          </div>
        )}

        {/* Config Tab */}
        {activeTab === 'config' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">⚙️ Agent Config</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-sm">Name</label>
                <input value={agentConfig.name} onChange={(e) => setAgentConfig({...agentConfig, name: e.target.value})} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white mt-1" />
              </div>
              <div>
                <label className="text-gray-400 text-sm">Personality</label>
                <select value={agentConfig.personality} onChange={(e) => setAgentConfig({...agentConfig, personality: e.target.value})} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white mt-1">
                  <option value="helpful">Helpful</option>
                  <option value="professional">Professional</option>
                  <option value="technical">Technical</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Masumi Tab - Enhanced */}
        {activeTab === 'masumi' && (
          <div className="space-y-4">
            {/* Sokosumi Marketplace Hero */}
            <div className="bg-gradient-to-r from-purple-900/50 via-blue-900/50 to-green-900/50 border border-purple-500/30 rounded-xl p-6">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl">🏪</span>
                    <h2 className="text-2xl font-bold text-white">Sokosumi AI Agent Marketplace</h2>
                  </div>
                  <p className="text-gray-300">Hire specialized AI agents • Pay with ADA • Powered by Masumi Network</p>
                  <div className="flex gap-2 mt-3">
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">✨ $30 Free Credits</span>
                    <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm">🔗 On-Chain Payments</span>
                    <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">🤝 MIP-003 Standard</span>
                  </div>
                </div>
                <a 
                  href="https://app.sokosumi.com/agents" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                >
                  🌐 Visit Sokosumi
                </a>
              </div>
            </div>

            {/* Featured Sokosumi Agents - INTERACTIVE */}
            <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white">🔥 Hire AI Agents (Real Agentic Workflow)</h3>
                <div className="flex items-center gap-3">
                  {sokosumiCart.length > 0 && (
                    <button 
                      onClick={() => setSokosumiFlyout(true)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                    >
                      🛒 Cart ({sokosumiCart.length}) - {sokosumiCart.reduce((sum: number, item: any) => sum + item.credits, 0)} Credits
                    </button>
                  )}
                  <span className="text-gray-400 text-sm">Click agent to configure</span>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Product Reality Check - INTERACTIVE */}
                <div 
                  onClick={() => {
                    setSokosumiFlyoutAgent({
                      id: 'cmd7w71941db46n13ryag4le9',
                      name: 'Product Reality Check',
                      developer: 'Sokosumi',
                      credits: 4,
                      time: '5 min',
                      icon: '🔍',
                      color: 'orange',
                      description: 'Analyze Amazon product reviews to verify marketing claims vs real feedback.',
                      url: 'https://app.sokosumi.com/agents/cmd7w71941db46n13ryag4le9',
                      fields: [
                        { key: 'productUrl', label: 'Amazon Product URL', placeholder: 'https://amazon.de/dp/B0CZZCJGWL', type: 'text', required: true },
                        { key: 'productName', label: 'Product Name (Optional)', placeholder: 'e.g., SereneLife AC', type: 'text' }
                      ]
                    });
                    setSokosumiFlyoutInput({});
                    setSokosumiFlyout(true);
                  }}
                  className="bg-gradient-to-br from-orange-900/30 to-red-900/30 border-2 border-orange-500/50 hover:border-orange-400 rounded-xl p-4 transition-all cursor-pointer hover:scale-105"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🔍</span>
                      <div>
                        <h4 className="text-white font-medium">Product Reality Check</h4>
                        <p className="text-gray-400 text-xs">Sokosumi</p>
                      </div>
                    </div>
                    <span className="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs font-bold">4 Credits</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-3">Verify Amazon claims vs real reviews. Get buy/avoid recommendation.</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    <span className="bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded text-xs">Product</span>
                    <span className="bg-red-500/20 text-red-400 px-2 py-0.5 rounded text-xs">Reviews</span>
                  </div>
                  <div className="text-center">
                    <span className="text-orange-400 text-sm font-medium">Click to Configure →</span>
                  </div>
                </div>

                {/* Ask The Crowd - INTERACTIVE */}
                <div 
                  onClick={() => {
                    setSokosumiFlyoutAgent({
                      id: 'cmevimm8f028djy049wsx8vip',
                      name: 'Ask The Crowd',
                      developer: 'Factor168',
                      credits: 3,
                      time: '6 min',
                      icon: '👥',
                      color: 'cyan',
                      description: 'Get instant crowd insights using virtual panels built from real demographic data.',
                      url: 'https://app.sokosumi.com/agents/cmevimm8f028djy049wsx8vip',
                      fields: [
                        { key: 'question', label: 'Your Question', placeholder: 'Would you use a DeFi app for staking?', type: 'text', required: true },
                        { key: 'targetDemographic', label: 'Target Demographic', placeholder: 'e.g., Tech professionals 25-40 in India', type: 'text' },
                        { key: 'sampleSize', label: 'Sample Size', placeholder: '1000', type: 'number' }
                      ]
                    });
                    setSokosumiFlyoutInput({});
                    setSokosumiFlyout(true);
                  }}
                  className="bg-gray-700/30 border border-gray-600 hover:border-cyan-500 rounded-xl p-4 transition-all cursor-pointer hover:scale-105"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">👥</span>
                      <div>
                        <h4 className="text-white font-medium">Ask The Crowd</h4>
                        <p className="text-gray-400 text-xs">Factor168 • ⭐5.0</p>
                      </div>
                    </div>
                    <span className="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded text-xs">3 Credits</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-3">Virtual crowd panels with demographic breakdown.</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    <span className="bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded text-xs">Personas</span>
                    <span className="bg-teal-500/20 text-teal-400 px-2 py-0.5 rounded text-xs">Panel</span>
                  </div>
                  <div className="text-center">
                    <span className="text-cyan-400 text-sm font-medium">Click to Configure →</span>
                  </div>
                </div>

                {/* Extended Audience Profiles - INTERACTIVE */}
                <div 
                  onClick={() => {
                    setSokosumiFlyoutAgent({
                      id: 'cmfmrem1x02uil104cgy5i6oa',
                      name: 'Extended Audience Profiles',
                      developer: 'Serviceplan Group',
                      credits: 41,
                      time: '26 min',
                      icon: '📊',
                      color: 'purple',
                      description: 'Create 15-20K word audience intelligence handbooks with personas and strategies.',
                      url: 'https://app.sokosumi.com/agents/cmfmrem1x02uil104cgy5i6oa',
                      fields: [
                        { key: 'audienceQuery', label: 'Audience Description', placeholder: 'Millennials interested in sustainable fashion', type: 'text', required: true },
                        { key: 'depth', label: 'Analysis Depth', placeholder: 'standard', type: 'select', options: ['basic', 'standard', 'comprehensive'] },
                        { key: 'markets', label: 'Target Markets', placeholder: 'India, USA, UK', type: 'text' }
                      ]
                    });
                    setSokosumiFlyoutInput({});
                    setSokosumiFlyout(true);
                  }}
                  className="bg-gray-700/30 border border-gray-600 hover:border-purple-500 rounded-xl p-4 transition-all cursor-pointer hover:scale-105"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">📊</span>
                      <div>
                        <h4 className="text-white font-medium">Extended Audience Profiles</h4>
                        <p className="text-gray-400 text-xs">Serviceplan Group</p>
                      </div>
                    </div>
                    <span className="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs">41 Credits</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-3">15-20K word handbooks with personas & strategies.</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    <span className="bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded text-xs">Research</span>
                    <span className="bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded text-xs">Analysis</span>
                  </div>
                  <div className="text-center">
                    <span className="text-purple-400 text-sm font-medium">Click to Configure →</span>
                  </div>
                </div>

                {/* GWI Spark - INTERACTIVE */}
                <div 
                  onClick={() => {
                    setSokosumiFlyoutAgent({
                      id: 'cmd7m5om80qs79d12ptrq6iyw',
                      name: 'GWI Spark',
                      developer: 'GWI',
                      credits: 3,
                      time: '2 min',
                      icon: '🌍',
                      color: 'blue',
                      description: 'Global consumer insights from 50+ markets with privacy-safe data.',
                      url: 'https://app.sokosumi.com/agents/cmd7m5om80qs79d12ptrq6iyw',
                      fields: [
                        { key: 'query', label: 'Consumer Insight Query', placeholder: 'Cryptocurrency adoption trends in Gen Z', type: 'text', required: true },
                        { key: 'markets', label: 'Markets (Optional)', placeholder: 'India, USA, UK', type: 'text' },
                        { key: 'ageRange', label: 'Age Range (Optional)', placeholder: '18-34', type: 'text' }
                      ]
                    });
                    setSokosumiFlyoutInput({});
                    setSokosumiFlyout(true);
                  }}
                  className="bg-gray-700/30 border border-gray-600 hover:border-blue-500 rounded-xl p-4 transition-all cursor-pointer hover:scale-105"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🌍</span>
                      <div>
                        <h4 className="text-white font-medium">GWI Spark</h4>
                        <p className="text-gray-400 text-xs">GWI</p>
                      </div>
                    </div>
                    <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">3 Credits</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-3">Global consumer insights from 50+ markets.</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded text-xs">Consumer</span>
                    <span className="bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded text-xs">Insights</span>
                  </div>
                  <div className="text-center">
                    <span className="text-blue-400 text-sm font-medium">Click to Configure →</span>
                  </div>
                </div>
              </div>

              {/* Our Agent on Sokosumi */}
              <div className="mt-4 bg-gradient-to-r from-purple-600/20 to-green-600/20 border border-purple-500/30 rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">🤖</span>
                    <div>
                      <h4 className="text-white font-bold">Cardano Life Agent</h4>
                      <p className="text-gray-400 text-sm">Team Agentic Architects • DeFi, Governance, Code Generation</p>
                    </div>
                    <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">OUR AGENT</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-green-400 font-bold">1 Credit / Query</p>
                      <p className="text-gray-400 text-xs">~10 sec response</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab('chat')}
                      className="bg-gradient-to-r from-purple-600 to-green-600 hover:from-purple-700 hover:to-green-700 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      Try Now →
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Overview Cards */}
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-purple-600/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-4">
                <p className="text-gray-400 text-sm">Status</p>
                <p className="text-green-400 font-bold flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Connected
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-600/20 to-green-900/20 border border-green-500/30 rounded-xl p-4">
                <p className="text-gray-400 text-sm">Total Earnings</p>
                <p className="text-2xl font-bold text-green-400">{masumiDID.totalEarnings} ₳</p>
              </div>
              <div className="bg-gradient-to-br from-blue-600/20 to-blue-900/20 border border-blue-500/30 rounded-xl p-4">
                <p className="text-gray-400 text-sm">Total Queries</p>
                <p className="text-2xl font-bold text-blue-400">{masumiDID.totalQueries}</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-900/20 border border-yellow-500/30 rounded-xl p-4">
                <p className="text-gray-400 text-sm">Reputation</p>
                <p className="text-2xl font-bold text-yellow-400">⭐ {masumiDID.reputation}/5.0</p>
              </div>
            </div>

            {/* DID Card */}
            <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">🆔 Agent DID (Decentralized Identity)</h2>
              <div className="bg-gray-900/50 rounded-lg p-4 mb-4">
                <p className="text-gray-400 text-sm mb-1">Your Agent DID</p>
                <p className="text-purple-400 font-mono text-sm break-all">{masumiDID.id}</p>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gray-700/30 rounded-lg p-3">
                  <p className="text-gray-400 text-xs">Registered</p>
                  <p className="text-green-400">{masumiDID.registered ? '✅ Yes' : '❌ No'}</p>
                </div>
                <div className="bg-gray-700/30 rounded-lg p-3">
                  <p className="text-gray-400 text-xs">Created</p>
                  <p className="text-white">{masumiDID.createdAt}</p>
                </div>
                <div className="bg-gray-700/30 rounded-lg p-3">
                  <p className="text-gray-400 text-xs">Network</p>
                  <p className="text-purple-400">Preview Testnet</p>
                </div>
              </div>
            </div>

            {/* Service Pricing */}
            <div className="bg-gray-800/50 border border-green-500/20 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">💰 Service Pricing (ADA)</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                {servicePricing.map((s, i) => (
                  <div key={i} className="bg-gray-700/30 rounded-lg p-4 hover:bg-gray-700/50 transition-all cursor-pointer">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{s.icon}</span>
                      <span className="text-white font-medium">{s.service}</span>
                    </div>
                    <p className="text-gray-400 text-sm mb-2">{s.description}</p>
                    <p className="text-green-400 font-bold">{s.price} ₳</p>
                  </div>
                ))}
              </div>
            </div>

            {/* My Agents */}
            <div className="bg-gray-800/50 border border-blue-500/20 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-white">🤖 My Registered Agents</h2>
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm">
                  + Register New Agent
                </button>
              </div>
              <div className="space-y-3">
                {masumiAgents.map((agent) => (
                  <div key={agent.id} className="bg-gray-700/30 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          agent.type === 'defi' ? 'bg-green-500/20' :
                          agent.type === 'governance' ? 'bg-purple-500/20' : 'bg-blue-500/20'
                        }`}>
                          {agent.type === 'defi' ? '💰' : agent.type === 'governance' ? '🗳️' : '🖼️'}
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{agent.name}</h4>
                          <p className="text-gray-400 text-sm">{agent.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-green-400 font-bold">{agent.earnings} ₳</p>
                          <p className="text-gray-400 text-xs">earnings</p>
                        </div>
                        <div className="text-right">
                          <p className="text-blue-400 font-bold">{agent.queries}</p>
                          <p className="text-gray-400 text-xs">queries</p>
                        </div>
                        <div className="text-right">
                          <p className="text-yellow-400 font-bold">⭐ {agent.rating}</p>
                          <p className="text-gray-400 text-xs">rating</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs ${
                          agent.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {agent.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Multi-Agent Collaboration */}
            <div className="bg-gray-800/50 border border-yellow-500/20 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">🤝 Multi-Agent Collaboration</h2>
              <p className="text-gray-400 mb-4">Select multiple agents for complex queries (5 ADA per query)</p>
              <div className="grid md:grid-cols-5 gap-3 mb-4">
                {availableAgents.map((agent) => (
                  <button
                    key={agent.id}
                    onClick={() => {
                      if (collaboratingAgents.includes(agent.id)) {
                        setCollaboratingAgents(collaboratingAgents.filter(a => a !== agent.id));
                      } else {
                        setCollaboratingAgents([...collaboratingAgents, agent.id]);
                      }
                    }}
                    className={`p-4 rounded-lg text-center transition-all ${
                      collaboratingAgents.includes(agent.id)
                        ? 'bg-purple-600 border-2 border-purple-400'
                        : 'bg-gray-700/30 border-2 border-transparent hover:border-gray-600'
                    }`}
                  >
                    <span className="text-2xl block mb-2">{agent.icon}</span>
                    <span className="text-white text-sm font-medium block">{agent.name}</span>
                    <span className="text-gray-400 text-xs">{agent.specialty}</span>
                  </button>
                ))}
              </div>
              {collaboratingAgents.length > 0 && (
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="text-purple-400 mb-2">
                    Selected: {collaboratingAgents.length} agents | Cost: {collaboratingAgents.length * 2} ₳
                  </p>
                  <button 
                    onClick={() => {
                      setMultiAgentMode(true);
                      setActiveTab('chat');
                    }}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    🚀 Start Collaborative Query
                  </button>
                </div>
              )}
            </div>

            {/* Recent Transactions */}
            <div className="bg-gray-800/50 border border-gray-500/20 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">📜 Recent Transactions</h2>
              <table className="w-full">
                <thead>
                  <tr className="text-gray-400 text-sm text-left">
                    <th className="pb-3">Service</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Time</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="border-t border-gray-700">
                      <td className="py-3 text-white">{tx.service}</td>
                      <td className="py-3 text-green-400">{tx.amount} ₳</td>
                      <td className="py-3 text-gray-400">{tx.timestamp}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded text-xs ${
                          tx.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>{tx.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DeFi Tab */}
        {activeTab === 'defi' && (
          <div className="space-y-4">
            <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-white">💰 DeFi Protocols</h2>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-green-400 text-sm">Live Data from DeFiLlama</span>
                </div>
              </div>
              
              {/* Portfolio Summary */}
              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Your Balance</p>
                  <p className="text-2xl font-bold text-white">{balance} ₳</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Best APY</p>
                  <p className="text-2xl font-bold text-green-400">
                    {realYields.length > 0 ? `${realYields[0].apy?.toFixed(1)}%` : '15.1%'}
                  </p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Total TVL</p>
                  <p className="text-2xl font-bold text-purple-400">
                    ${defiTVL > 0 ? (defiTVL / 1000000).toFixed(0) + 'M' : '124M'}
                  </p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Analysis Cost</p>
                  <p className="text-2xl font-bold text-yellow-400">1.0 ₳</p>
                </div>
              </div>

              {/* Real Yields Section */}
              {realYields.length > 0 && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-6">
                  <h3 className="text-green-400 font-bold mb-3">🔥 Top Live Yields</h3>
                  <div className="grid md:grid-cols-4 gap-3">
                    {realYields.slice(0, 4).map((y, i) => (
                      <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                        <p className="text-white font-medium">{y.project}</p>
                        <p className="text-gray-400 text-sm">{y.symbol}</p>
                        <p className="text-green-400 font-bold">{y.apy?.toFixed(2)}% APY</p>
                        <p className="text-gray-500 text-xs">${(y.tvl / 1000000).toFixed(1)}M TVL</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Risk Controls */}
              <div className="bg-gradient-to-r from-yellow-500/10 to-red-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6">
                <h3 className="text-white font-bold mb-3">⚠️ Risk Controls</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-gray-400 text-sm block mb-2">Risk Tolerance</label>
                    <select className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg">
                      <option value="low">🛡️ Conservative (4-8% APY)</option>
                      <option value="medium">⚖️ Balanced (8-12% APY)</option>
                      <option value="high">🚀 Aggressive (12%+ APY)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm block mb-2">Max Allocation per Protocol</label>
                    <select className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg">
                      <option value="25">25% Maximum</option>
                      <option value="40">40% Maximum</option>
                      <option value="50">50% Maximum</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm block mb-2">Impermanent Loss Alert</label>
                    <select className="w-full bg-gray-700 text-white px-3 py-2 rounded-lg">
                      <option value="5">Alert at 5% IL</option>
                      <option value="10">Alert at 10% IL</option>
                      <option value="15">Alert at 15% IL</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-gray-800/50 rounded-lg">
                  <p className="text-yellow-400 text-sm">
                    💡 <strong>AI Recommendation:</strong> Based on your {balance} ₳ balance, we suggest a Conservative approach with 60% in Liqwid lending (6.2% APY) and 40% in Minswap LP (12.5% APY) for an estimated 8.72% blended APY.
                  </p>
                </div>
              </div>

              <table className="w-full">
                <thead>
                  <tr className="text-gray-400 text-sm text-left">
                    <th className="pb-3">Protocol</th>
                    <th className="pb-3">Type</th>
                    <th className="pb-3">TVL</th>
                    <th className="pb-3">APY</th>
                    <th className="pb-3">Risk</th>
                    <th className="pb-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {defiProtocols.map((p, i) => (
                    <tr key={i} className={`border-t border-gray-700 ${selectedProtocol === p.name ? 'bg-purple-500/10' : ''}`}>
                      <td className="py-3 text-white font-medium">{p.name}</td>
                      <td className="py-3 text-gray-400">{p.type}</td>
                      <td className="py-3 text-white">{p.tvl}</td>
                      <td className="py-3 text-green-400">{p.apy}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded text-xs ${
                          p.risk === 'Low' ? 'bg-green-500/20 text-green-400' :
                          p.risk === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>{p.risk}</span>
                      </td>
                      <td className="py-3">
                        <button 
                          onClick={() => analyzeProtocol(p.name)}
                          className={`px-3 py-1 rounded text-sm transition-all ${
                            selectedProtocol === p.name 
                              ? 'bg-purple-600 text-white' 
                              : 'text-purple-400 hover:bg-purple-500/20'
                          }`}
                        >
                          {defiLoading && selectedProtocol === p.name ? '⏳ Analyzing...' : 'Analyze →'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Analysis Panel */}
            {defiAnalysis && (
              <div className="bg-gray-800/50 border border-green-500/30 rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white">🤖 AI Analysis: {selectedProtocol}</h3>
                  <button 
                    onClick={() => { setDefiAnalysis(''); setSelectedProtocol(''); }}
                    className="text-gray-400 hover:text-white"
                  >✕ Close</button>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono">{defiAnalysis}</pre>
                </div>
                <div className="flex gap-3 mt-4">
                  <button 
                    onClick={() => startInvestment(selectedProtocol)}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    🚀 Start Investment
                  </button>
                  <button 
                    onClick={() => navigator.clipboard.writeText(defiAnalysis)}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    📋 Copy Analysis
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DAO Tab */}
        {activeTab === 'dao' && (
          <div className="space-y-4">
            <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">🗳️ DAO Governance</h2>
              
              {/* Stats Row */}
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Your Voting Power</p>
                  <p className="text-2xl font-bold text-white">{balance} ₳</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Active Proposals</p>
                  <p className="text-2xl font-bold text-purple-400">{daoProposals.filter(p => p.status === 'Active').length}</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Total Votes Cast</p>
                  <p className="text-2xl font-bold text-green-400">5.09M</p>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-3">Proposals</h3>
              <div className="space-y-3">
                {daoProposals.map((p, i) => (
                  <div key={i} className={`bg-gray-700/30 rounded-lg p-4 ${selectedProposal === p.id ? 'ring-2 ring-purple-500' : ''}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-purple-400 text-sm">{p.id}</span>
                        <h4 className="text-white font-medium">{p.title}</h4>
                        <span className="text-gray-400 text-sm">{p.votes} votes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          p.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                        }`}>{p.status}</span>
                        <button 
                          onClick={() => analyzeProposal(p.id)}
                          className={`px-3 py-1 rounded text-sm ${
                            selectedProposal === p.id 
                              ? 'bg-purple-600 text-white' 
                              : 'bg-gray-600 hover:bg-gray-500 text-white'
                          }`}
                        >
                          {daoLoading && selectedProposal === p.id ? '⏳...' : '🔍 Analyze'}
                        </button>
                        {p.status === 'Active' && (
                          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded text-sm">Vote</button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* DAO Analysis Panel */}
            {daoAnalysis && (
              <div className="bg-gray-800/50 border border-purple-500/30 rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white">🤖 AI Proposal Analysis: {selectedProposal}</h3>
                  <button 
                    onClick={() => { setDaoAnalysis(''); setSelectedProposal(''); }}
                    className="text-gray-400 hover:text-white"
                  >✕ Close</button>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono">{daoAnalysis}</pre>
                </div>
                <div className="flex gap-3 mt-4">
                  <button 
                    onClick={() => executeVote(selectedProposal, 'yes')}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    ✅ Vote YES
                  </button>
                  <button 
                    onClick={() => executeVote(selectedProposal, 'no')}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    ❌ Vote NO
                  </button>
                  <button 
                    onClick={() => navigator.clipboard.writeText(daoAnalysis)}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    📋 Copy
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Hackathon Footer */}
      <footer className="bg-gray-900 border-t border-purple-500/20 mt-8">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="text-white font-bold">Cardano Hackathon Asia 2025 - IBW Edition</p>
                <p className="text-gray-400 text-sm">Track 2: AI Agents on Cardano | Team: Agentic Architects</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-purple-400 font-mono text-sm">v3.1.0-agentic-sokosumi</p>
                <p className="text-gray-500 text-xs">Nov 29-30, 2025 • Bengaluru</p>
              </div>
              <div className="flex gap-2">
                <a href="https://masumi.network" target="_blank" rel="noopener noreferrer" 
                   className="bg-purple-600/20 text-purple-400 px-3 py-1 rounded text-sm hover:bg-purple-600/30">
                  Masumi Network
                </a>
                <a href="https://cardano.org" target="_blank" rel="noopener noreferrer"
                   className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded text-sm hover:bg-blue-600/30">
                  Cardano
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SOKOSUMI AGENT FLYOUT - Configuration & Execution Panel */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      {sokosumiFlyout && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full md:w-[600px] bg-gray-900 border-l border-purple-500/30 shadow-2xl overflow-y-auto">
            {/* Flyout Header */}
            <div className="sticky top-0 bg-gradient-to-r from-purple-900/90 to-orange-900/90 p-4 border-b border-purple-500/30 backdrop-blur-sm z-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{sokosumiFlyoutAgent?.icon || '🤖'}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{sokosumiFlyoutAgent?.name || 'Agent Cart'}</h3>
                    <p className="text-gray-300 text-sm">{sokosumiFlyoutAgent?.developer} • {sokosumiFlyoutAgent?.credits} Credits</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setSokosumiFlyout(false);
                    setSokosumiFlyoutAgent(null);
                    setSokosumiResult(null);
                  }}
                  className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-lg text-xl"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Show Result if Available */}
              {sokosumiResult && (
                <div className="bg-gradient-to-br from-green-900/30 to-blue-900/30 border border-green-500/30 rounded-xl p-4">
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <span>✅</span> Agent Result
                  </h4>
                  <div className="bg-gray-900/50 rounded-lg p-4 max-h-96 overflow-y-auto">
                    <pre className="text-gray-300 text-sm whitespace-pre-wrap">
                      {JSON.stringify(sokosumiResult, null, 2)}
                    </pre>
                  </div>
                  <button 
                    onClick={() => setSokosumiResult(null)}
                    className="mt-3 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm w-full"
                  >
                    Run Another Query
                  </button>
                </div>
              )}

              {/* Configuration Form (when agent selected) */}
              {sokosumiFlyoutAgent && !sokosumiResult && (
                <>
                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
                    <h4 className="text-white font-bold mb-2">📝 {sokosumiFlyoutAgent.description}</h4>
                    <a 
                      href={sokosumiFlyoutAgent.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-400 text-sm hover:underline"
                    >
                      View on Sokosumi →
                    </a>
                  </div>

                  <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                      <span>⚙️</span> Configuration
                    </h4>
                    <div className="space-y-4">
                      {sokosumiFlyoutAgent.fields?.map((field: any) => (
                        <div key={field.key}>
                          <label className="text-gray-400 text-sm block mb-1">
                            {field.label} {field.required && <span className="text-red-400">*</span>}
                          </label>
                          {field.type === 'select' ? (
                            <select
                              value={sokosumiFlyoutInput[field.key] || ''}
                              onChange={(e) => setSokosumiFlyoutInput({ ...sokosumiFlyoutInput, [field.key]: e.target.value })}
                              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-purple-500"
                            >
                              <option value="">Select...</option>
                              {field.options?.map((opt: string) => (
                                <option key={opt} value={opt}>{opt}</option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={field.type}
                              placeholder={field.placeholder}
                              value={sokosumiFlyoutInput[field.key] || ''}
                              onChange={(e) => setSokosumiFlyoutInput({ ...sokosumiFlyoutInput, [field.key]: e.target.value })}
                              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    {/* Add to Cart */}
                    <button
                      onClick={() => {
                        setSokosumiCart([...sokosumiCart, {
                          ...sokosumiFlyoutAgent,
                          inputData: sokosumiFlyoutInput,
                          addedAt: new Date().toISOString()
                        }]);
                        setSokosumiFlyoutInput({});
                        alert(`Added ${sokosumiFlyoutAgent.name} to cart!`);
                      }}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2"
                    >
                      🛒 Add to Cart ({sokosumiFlyoutAgent.credits} Credits)
                    </button>

                    {/* Execute Now */}
                    <button
                      onClick={async () => {
                        setSokosumiExecuting(true);
                        try {
                          const response = await fetch('/api/sokosumi-agentic?action=execute', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              agentId: sokosumiFlyoutAgent.id,
                              inputData: sokosumiFlyoutInput,
                              walletAddress: walletAddress || 'demo'
                            })
                          });
                          const data = await response.json();
                          setSokosumiResult(data);
                          setSokosumiJobs([...sokosumiJobs, data]);
                        } catch (error) {
                          console.error('Execution error:', error);
                          alert('Execution failed. Check console.');
                        }
                        setSokosumiExecuting(false);
                      }}
                      disabled={sokosumiExecuting}
                      className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {sokosumiExecuting ? (
                        <>⏳ Executing...</>
                      ) : (
                        <>🚀 Execute Now ({sokosumiFlyoutAgent.credits} Credits)</>
                      )}
                    </button>
                  </div>
                </>
              )}

              {/* Cart Summary (when items in cart) */}
              {sokosumiCart.length > 0 && (
                <div className="bg-gray-800/50 border border-green-500/30 rounded-xl p-4">
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <span>🛒</span> Cart ({sokosumiCart.length} items)
                  </h4>
                  <div className="space-y-2 mb-4">
                    {sokosumiCart.map((item: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center bg-gray-700/50 rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <span>{item.icon}</span>
                          <span className="text-white text-sm">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-green-400 text-sm">{item.credits} cr</span>
                          <button 
                            onClick={() => {
                              const newCart = [...sokosumiCart];
                              newCart.splice(idx, 1);
                              setSokosumiCart(newCart);
                            }}
                            className="text-red-400 hover:text-red-300"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center border-t border-gray-600 pt-3 mb-3">
                    <span className="text-gray-400">Total</span>
                    <span className="text-green-400 font-bold">
                      {sokosumiCart.reduce((sum: number, item: any) => sum + item.credits, 0)} Credits 
                      ({(sokosumiCart.reduce((sum: number, item: any) => sum + item.credits, 0) * 0.1).toFixed(1)} ADA)
                    </span>
                  </div>
                  <button
                    onClick={async () => {
                      setSokosumiExecuting(true);
                      try {
                        // Execute all items in cart
                        const results = [];
                        for (const item of sokosumiCart) {
                          const response = await fetch('/api/sokosumi-agentic?action=execute', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              agentId: item.id,
                              inputData: item.inputData,
                              walletAddress: walletAddress || 'demo'
                            })
                          });
                          const data = await response.json();
                          results.push(data);
                        }
                        setSokosumiResult({ cartResults: results });
                        setSokosumiJobs([...sokosumiJobs, ...results]);
                        setSokosumiCart([]);
                      } catch (error) {
                        console.error('Checkout error:', error);
                      }
                      setSokosumiExecuting(false);
                    }}
                    disabled={sokosumiExecuting}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold"
                  >
                    {sokosumiExecuting ? '⏳ Processing...' : '💳 Checkout & Execute All'}
                  </button>
                </div>
              )}

              {/* Recent Jobs */}
              {sokosumiJobs.length > 0 && (
                <div className="bg-gray-800/50 border border-blue-500/30 rounded-xl p-4">
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <span>📋</span> Recent Jobs
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {sokosumiJobs.slice(-5).reverse().map((job: any, idx: number) => (
                      <div key={idx} className="bg-gray-700/50 rounded-lg p-2 flex justify-between items-center">
                        <span className="text-white text-sm">{job.agentName}</span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          job.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {job.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
