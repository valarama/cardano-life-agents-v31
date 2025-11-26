import type { NextApiRequest, NextApiResponse } from 'next';

const VERTEX_AI_URL = process.env.VERTEX_AI_URL || 'https://asia-south1-chennai-geniai.cloudfunctions.net/vertex-ai-agent';
const BQ_ML_URL = process.env.BQ_ML_URL || 'https://asia-south1-chennai-geniai.cloudfunctions.net/bq-ml-predict';

// Masumi Network Agent Capabilities
const AGENT_CAPABILITIES = {
  dao: ['analyze_proposal', 'delegate_vote', 'governance_insights', 'voting_history'],
  defi: ['portfolio_analysis', 'yield_optimization', 'liquidity_check', 'swap_recommendation'],
  market: ['price_analysis', 'trend_prediction', 'sentiment_analysis', 'whale_tracking'],
  builder: ['generate_code', 'deploy_contract', 'test_dapp', 'audit_code']
};

// Intent Detection
function detectIntent(query: string): string {
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes('dao') || lowerQuery.includes('vote') || lowerQuery.includes('governance') || lowerQuery.includes('proposal')) {
    return 'dao';
  }
  if (lowerQuery.includes('defi') || lowerQuery.includes('swap') || lowerQuery.includes('yield') || lowerQuery.includes('liquidity') || lowerQuery.includes('stake')) {
    return 'defi';
  }
  if (lowerQuery.includes('price') || lowerQuery.includes('market') || lowerQuery.includes('trend') || lowerQuery.includes('analysis')) {
    return 'market';
  }
  if (lowerQuery.includes('build') || lowerQuery.includes('code') || lowerQuery.includes('dapp') || lowerQuery.includes('contract') || lowerQuery.includes('deploy')) {
    return 'builder';
  }
  
  return 'general';
}

// Generate contextual response
function generateContextualResponse(query: string, intent: string, context: any): string {
  const { balance, connectedProtocols, masumiEnabled } = context;
  
  switch (intent) {
    case 'dao':
      return `🗳️ **DAO Governance Analysis**

Based on your query about "${query.slice(0, 50)}...", here's my analysis:

**Current Cardano Governance Status:**
• Voltaire Era is now active
• CIP-1694 governance framework in place
• DReps (Delegated Representatives) can vote on proposals

**Your Voting Power:**
• Wallet Balance: ${balance || '0'} ADA
• Potential Voting Weight: ${(parseFloat(balance || '0') * 1).toFixed(0)} votes

**Recommendation:**
I can help you:
1. Analyze specific proposals before voting
2. Delegate your voting power to a DRep
3. Track governance actions affecting your stake

Would you like me to analyze a specific proposal or help with vote delegation?`;

    case 'defi':
      const protocols = connectedProtocols?.length > 0 
        ? connectedProtocols.join(', ') 
        : 'None connected yet';
      
      return `💰 **DeFi Strategy Analysis**

**Your DeFi Overview:**
• Available Balance: ${balance || '0'} ADA
• Connected Protocols: ${protocols}

**Current Cardano DeFi Opportunities:**
| Protocol | Type | APY | Risk |
|----------|------|-----|------|
| Minswap | DEX/LP | 8-15% | Medium |
| SundaeSwap | DEX | 6-12% | Medium |
| Liqwid | Lending | 4-8% | Low |
| Indigo | Synthetics | 10-20% | High |

**Personalized Recommendations:**
${parseFloat(balance || '0') > 1000 
  ? '• With your balance, consider diversifying across 2-3 protocols\n• Liquidity provision on Minswap could yield 12%+ APY'
  : '• Start with staking for steady 4-5% returns\n• Consider accumulating more ADA before LP positions'}

Would you like me to create a detailed DeFi strategy?`;

    case 'market':
      return `📊 **Market Intelligence Report**

**Cardano (ADA) Analysis:**
• Network: Preview Testnet (for development)
• Your Balance: ${balance || '0'} tADA

**Market Indicators:**
• Network Activity: Growing (Voltaire upgrade active)
• DeFi TVL: ~$150M across protocols
• NFT Volume: Steady with JPG Store leading

**AI Sentiment Analysis:**
Based on recent data, Cardano sentiment is moderately bullish due to:
1. Governance participation increasing
2. Developer activity on Plutus/Aiken
3. Institutional interest in regulated staking

**Masumi Network Insights:**
${masumiEnabled 
  ? '🟢 Connected to Masumi - accessing multi-agent intelligence'
  : '🟡 Connect to Masumi for enhanced market predictions'}

Would you like a deeper analysis on any specific aspect?`;

    case 'builder':
      return `🔧 **dApp Builder Assistant**

I can help you build Cardano dApps! Here's what I can generate:

**Available Templates:**
1. 💳 **Wallet Connect** - CIP-30 compliant wallet integration
2. 💸 **Token Transfer** - Send ADA/native tokens
3. 🖼️ **NFT Gallery** - Display and mint NFTs
4. 📊 **Staking Dashboard** - Pool delegation interface
5. 🗳️ **DAO Voting** - Governance participation UI

**Quick Start Code:**
\`\`\`typescript
import { CardanoWallet, useWallet } from '@meshsdk/react';

export default function MyDApp() {
  const { connected, wallet } = useWallet();
  
  return (
    <div>
      <CardanoWallet />
      {connected && <p>Wallet connected!</p>}
    </div>
  );
}
\`\`\`

**Next Steps:**
1. Use the dApp Builder tab to drag-and-drop components
2. Configure each component's properties
3. Export the generated code
4. Deploy to Vercel/Cloud Run

What would you like to build?`;

    default:
      return `🤖 **Cardano Life Agent Ready**

Hello! I'm your AI companion on the Cardano blockchain, powered by Masumi Network.

**What I can help with:**
• 🗳️ **DAO Governance** - Analyze proposals, delegate votes
• 💰 **DeFi Strategy** - Optimize yields, manage positions
• 📊 **Market Analysis** - Price trends, sentiment analysis
• 🔧 **dApp Building** - Generate code, deploy contracts

**Your Current Status:**
• Wallet Balance: ${balance || '0'} ADA
• Masumi: ${masumiEnabled ? '🟢 Connected' : '🟡 Not connected'}

**Quick Actions:**
Just ask me anything like:
- "Analyze the latest governance proposal"
- "What's the best DeFi strategy for 1000 ADA?"
- "Help me build a NFT marketplace"
- "What's the market sentiment on Cardano?"

How can I assist you today?`;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { query, walletAddress, context, mode, intent: requestedIntent } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    // Use requested intent or detect it
    const intent = requestedIntent || detectIntent(query);
    const isHelpMode = mode === 'help';
    
    // Try to get AI response from Vertex AI
    let aiResponse = '';
    
    try {
      const vertexResponse = await fetch(VERTEX_AI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          walletAddress,
          intent,
          context: {
            ...context,
            balance: context?.balance || '0'
          },
          mode: isHelpMode ? 'help' : 'chat'
        }),
        signal: AbortSignal.timeout(15000) // 15 second timeout
      });

      if (vertexResponse.ok) {
        const data = await vertexResponse.json();
        aiResponse = data.response || data.message;
      }
    } catch (aiError) {
      console.log('Vertex AI unavailable, using local response');
    }

    // If no AI response, generate contextual response locally
    if (!aiResponse) {
      if (isHelpMode) {
        aiResponse = generateHelpResponse(query);
      } else {
        aiResponse = generateContextualResponse(query, intent, context || {});
      }
    }

    // Get ML predictions if available (skip for help mode)
    let predictions = null;
    if (!isHelpMode) {
      try {
        const mlResponse = await fetch(BQ_ML_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prediction_type: 'action',
            context: intent,
            walletAddress
          }),
          signal: AbortSignal.timeout(5000)
        });

        if (mlResponse.ok) {
          predictions = await mlResponse.json();
        }
      } catch (mlError) {
        console.log('ML predictions unavailable');
      }
    }

    return res.status(200).json({
      response: aiResponse,
      intent,
      mode: isHelpMode ? 'help' : 'chat',
      predictions,
      capabilities: AGENT_CAPABILITIES[intent as keyof typeof AGENT_CAPABILITIES] || [],
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Agent query error:', error);
    return res.status(500).json({ 
      error: 'Failed to process query',
      response: "I'm having trouble processing your request. Please try again.",
      message: error.message 
    });
  }
}

// Generate help response for knowledge base queries
function generateHelpResponse(query: string): string {
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes('aiken') || lowerQuery.includes('smart contract')) {
    return `📜 **Aiken Smart Contracts**

Aiken is Cardano's developer-friendly language - 10x simpler than Plutus!

**Quick Start:**
\`\`\`bash
curl -sSfL https://install.aiken-lang.org | bash
ak new my-project
ak check  # Run tests
ak build  # Compile
\`\`\`

**Simple Validator:**
\`\`\`rust
validator hello_cardano {
  fn spend(_datum: Void, _redeemer: Void, _ctx: ScriptContext) -> Bool {
    true
  }
}
\`\`\`

**Resources:**
- Playground: https://aiken-lang.org/playground
- Docs: https://aiken-lang.org

Need help with a specific contract? 🚀`;
  }
  
  if (lowerQuery.includes('mesh') || lowerQuery.includes('wallet') || lowerQuery.includes('connect')) {
    return `👛 **MeshJS Wallet Integration**

**Install:**
\`\`\`bash
npm install @meshsdk/core @meshsdk/react
\`\`\`

**Connect Wallet:**
\`\`\`typescript
import { BrowserWallet } from "@meshsdk/core";
const wallet = await BrowserWallet.enable("eternl");
const address = await wallet.getChangeAddress();
\`\`\`

**Send Transaction:**
\`\`\`typescript
import { Transaction } from '@meshsdk/core';
const tx = new Transaction({ initiator: wallet });
tx.sendLovelace(recipientAddress, '5000000');
const signed = await wallet.signTx(await tx.build());
await wallet.submitTx(signed);
\`\`\`

**Docs:** https://meshjs.dev 🔧`;
  }
  
  if (lowerQuery.includes('hydra') || lowerQuery.includes('scaling') || lowerQuery.includes('layer 2')) {
    return `⚡ **Hydra Layer 2 Scaling**

**Performance:**
- ⏱️ <1 second finality
- 🚀 1000 TPS per head
- 💰 Near-zero fees

**Quick Start:**
\`\`\`bash
cabal install hydra-node
hydra-node --testnet
\`\`\`

**How It Works:**
1. Open Hydra Head (state channel)
2. Transact off-chain at blazing speed
3. Close head - final state on-chain

**Docs:** https://hydra.family 🌊`;
  }
  
  if (lowerQuery.includes('midnight') || lowerQuery.includes('privacy') || lowerQuery.includes('zk')) {
    return `🔒 **Midnight Privacy Layer**

Cardano's ZK sidechain for privacy!

**Features:**
- Zero-Knowledge Proofs (ZKPs)
- Selective disclosure
- Compact language

**Use Cases:**
- Private payments
- Medical records
- Sealed auctions

**Get Started:** https://midnight.network/devnet 🌙`;
  }
  
  if (lowerQuery.includes('defi') || lowerQuery.includes('yield') || lowerQuery.includes('protocol')) {
    return `💰 **Cardano DeFi Protocols**

| Protocol | Type | APY |
|----------|------|-----|
| Minswap | DEX | 12.5% |
| SundaeSwap | DEX | 8.3% |
| Liqwid | Lending | 6.2% |
| Indigo | Synths | 15.1% |

**Links:**
- minswap.org
- sundaeswap.finance
- liqwid.finance
- indigoprotocol.io 📈`;
  }
  
  return `📚 **Cardano Development Help**

**Topics I Know:**
- 📜 Aiken smart contracts
- 👛 MeshJS wallet integration
- ⚡ Hydra scaling
- 🔒 Midnight privacy
- 💰 DeFi protocols

**Quick Links:**
- Aiken: https://aiken-lang.org
- MeshJS: https://meshjs.dev
- Hydra: https://hydra.family
- Faucet: https://docs.cardano.org/cardano-testnet/tools/faucet

What would you like to learn? 🎓`;
}
