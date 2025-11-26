import functions_framework
import json
import os

PROJECT_ID = os.environ.get('PROJECT_ID', 'chennai-geniai')
LOCATION = os.environ.get('LOCATION', 'asia-south1')

# ═══════════════════════════════════════════════════════════════
# CARDANO KNOWLEDGE BASE FOR RAG
# ═══════════════════════════════════════════════════════════════
CARDANO_KNOWLEDGE = """
═══════════════════════════════════════════════════════════════
CARDANO HACKATHON ASIA 2025 - COMPLETE KNOWLEDGE BASE
═══════════════════════════════════════════════════════════════

WORKSHOP 1 - CARDANO DEVELOPMENT BASICS:
• eUTxO (Extended UTXO): No gas wars, true parallelism, predictable fees
• Ouroboros Proof-of-Stake: Stake ADA = chance to create blocks, delegation for passive rewards
• Testnet faucet: https://docs.cardano.org/cardano-testnet/tools/faucet
• Install Aiken: curl -sSfL https://install.aiken-lang.org | bash
• Install Cardano CLI: curl -sSL https://install.cardano.org | bash
• First Aiken validator (always succeeds):
  validator hello_cardano {
    fn spend(_datum: Void, _redeemer: Void, _ctx: ScriptContext) -> Bool { true }
  }

WORKSHOP 2 - BUILDING dAPPS WITH MESHJS:
• MeshJS: Best wallet connector for Cardano - https://meshjs.dev
• Connect wallet code: 
  import { BrowserWallet } from "@meshsdk/core";
  const wallet = await BrowserWallet.enable("eternl");
  const address = await wallet.getChangeAddress();
• Blockfrost API for querying blockchain: https://blockfrost.io
• Query UTXOs:
  const utxos = await fetch(`https://cardano-preprod.blockfrost.io/api/v0/addresses/${scriptAddr}/utxos`, {
    headers: { project_id: "preprod_YourKey" }
  });
• Example project: Tic-Tac-Toe betting game - https://github.com/meshjs/cardano-tic-tac-toe

WORKSHOP 3 - AI AGENTS ON CARDANO (TRACK 2):
• Masumi Network: Agent monetization, DIDs, reputation system
• Flow: User → AI Agent → Cardano Transaction → On-chain execution
• Services pricing: DAO Voting (2 ADA), DeFi Planning (1 ADA), Market Analysis (1.5 ADA)
• Agent capabilities: DAO governance, DeFi strategy, market insights, dApp building
• Winning ideas: Resume screening (privacy), Finance buddy (payments), Study agent (rewards)

WORKSHOP 4 - AIKEN SMART CONTRACTS (DEEP DIVE):
• Aiken: 10x less code than Plutus, human readable, built-in tests
• Gift Card Example:
  validator gift_card {
    fn spend(datum: PubKeyHash, _redeemer: Void, ctx: ScriptContext) -> Bool {
      ctx.tx.signatories contains datum
    }
  }
• Commands: ak new project-name, ak check (tests), ak build, ak address
• Playground: https://aiken-lang.org/playground
• Documentation: https://aiken-lang.org

WORKSHOP 5 - MIDNIGHT PRIVACY (ZK SIDECHAIN):
• Midnight: Cardano's ZK sidechain for privacy
• Compact language for privacy dApps
• Use cases: Private payments, medical data, sealed auctions, confidential KYC
• Devnet: https://midnight.network/devnet
• ZKPs (Zero-Knowledge Proofs) for selective disclosure

WORKSHOP 6 - HYDRA SCALING (LAYER 2):
• Hydra Head: Off-chain state channels, 100% secure
• Performance: <1 second finality, 1000 TPS per head, 100 heads = 100,000+ TPS
• Setup: cabal install hydra-node, then hydra-node --testnet
• Use cases: High-speed DeFi, gaming, micropayments
• Documentation: https://hydra.family

DEFI PROTOCOLS ON CARDANO:
• Minswap: DEX, ~$45M TVL, 12.5% APY - https://minswap.org
• SundaeSwap: DEX, ~$28M TVL, 8.3% APY - https://sundaeswap.finance
• Liqwid: Lending protocol, ~$19M TVL, 6.2% APY - https://liqwid.finance
• Indigo: Synthetic assets, ~$32M TVL, 15.1% APY - https://indigoprotocol.io

DAO & GOVERNANCE (VOLTAIRE ERA):
• CIP-1694: On-chain governance framework
• Stake key = voting power
• DReps (Delegated Representatives) for vote delegation
• CIP-95, CIP-105, CIP-108: Current governance proposals
• Catalyst: Treasury funding proposals

CARDANO LIFE AGENTS APP FEATURES:
• 💬 AI Chat: Gemini 2.0 powered conversations
• ⚙️ Config: Agent personality, privacy settings
• 🌐 Masumi: Agent registration, DID, earnings
• 💰 DeFi: Protocol connections, yield optimization
• 🗳️ DAO: Governance analysis, vote delegation
• 🔧 dApp Builder: Visual components, code generation
• 📚 Help: Knowledge base, tutorials

USEFUL LINKS:
• Aiken: https://aiken-lang.org
• MeshJS: https://meshjs.dev
• Blockfrost: https://blockfrost.io
• Hydra: https://hydra.family
• Midnight: https://midnight.network
• Masumi: https://masumi.network
• Cardano Docs: https://docs.cardano.org
• Testnet Faucet: https://docs.cardano.org/cardano-testnet/tools/faucet
"""

# Try to import Vertex AI
try:
    import vertexai
    from vertexai.generative_models import GenerativeModel
    vertexai.init(project=PROJECT_ID, location=LOCATION)
    VERTEX_AVAILABLE = True
except Exception as e:
    VERTEX_AVAILABLE = False
    print(f"Vertex AI not available: {e}")


@functions_framework.http
def generate(request):
    """Generate AI response with RAG-enhanced Cardano knowledge"""
    
    # CORS headers
    if request.method == 'OPTIONS':
        headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '3600'
        }
        return ('', 204, headers)
    
    headers = {'Access-Control-Allow-Origin': '*'}
    
    try:
        request_json = request.get_json(silent=True)
        
        if not request_json:
            return json.dumps({'error': 'No JSON body provided'}), 400, headers
        
        query = request_json.get('query', '')
        wallet_address = request_json.get('walletAddress', '')
        intent = request_json.get('intent', 'general')
        context = request_json.get('context', {})
        mode = request_json.get('mode', 'chat')  # chat or help
        
        if not query:
            return json.dumps({'error': 'Query is required'}), 400, headers
        
        balance = context.get('balance', '0')
        model_name = 'demo'
        
        if VERTEX_AVAILABLE:
            model_name = "gemini-2.0-flash-001"
            try:
                model = GenerativeModel(model_name)
            except Exception:
                model_name = "gemini-1.5-flash-002"
                model = GenerativeModel(model_name)
            
            # RAG-enhanced prompt with knowledge base
            if mode == 'help':
                prompt = f"""You are a Cardano Development Helper for the hackathon.

KNOWLEDGE BASE (use this to answer accurately):
{CARDANO_KNOWLEDGE}

INSTRUCTIONS:
- Answer questions about Cardano development using the knowledge base
- Provide code examples when relevant
- Include links to resources
- Use emojis for readability
- Be helpful and encouraging
- If asked about something not in the knowledge base, say so

User Query: {query}

Provide a helpful, accurate response:"""
            else:
                prompt = f"""You are a Cardano Life Agent - an AI companion on the Cardano blockchain.

KNOWLEDGE BASE:
{CARDANO_KNOWLEDGE}

USER CONTEXT:
- Wallet: {wallet_address[:20] + '...' if wallet_address else 'Not connected'}
- Balance: {balance} ADA
- Intent: {intent}
- Mode: {mode}

CAPABILITIES:
- DAO governance analysis and voting delegation
- DeFi strategy and yield optimization
- Market insights and predictions
- dApp development guidance

INSTRUCTIONS:
- Be helpful, use emojis
- Provide accurate Cardano information from knowledge base
- For code questions, give working examples
- Mention relevant services and prices when appropriate

User Query: {query}

Provide a helpful response:"""

            response = model.generate_content(prompt)
            ai_response = response.text
        else:
            ai_response = get_demo_response(intent, query, context, mode)
        
        return json.dumps({
            'response': ai_response,
            'intent': intent,
            'mode': mode,
            'model': model_name,
            'knowledge_grounded': True,
            'success': True
        }), 200, headers
        
    except Exception as e:
        print(f"Error: {str(e)}")
        return json.dumps({
            'error': str(e),
            'response': get_demo_response('general', '', {}, 'chat'),
            'success': False
        }), 200, headers


def get_demo_response(intent, query, context, mode='chat'):
    """Generate demo responses with knowledge when Vertex AI is unavailable"""
    
    balance = context.get('balance', '0')
    query_lower = query.lower() if query else ''
    
    # Help mode responses
    if mode == 'help':
        if 'aiken' in query_lower or 'smart contract' in query_lower:
            return """📜 **Aiken Smart Contracts**

Aiken is Cardano's developer-friendly smart contract language - 10x simpler than Plutus!

**Quick Start:**
```bash
curl -sSfL https://install.aiken-lang.org | bash
ak new my-project
ak check  # Run tests
ak build  # Compile
```

**Simple Validator Example:**
```rust
validator hello_cardano {
  fn spend(_datum: Void, _redeemer: Void, _ctx: ScriptContext) -> Bool {
    true  // Always succeeds
  }
}
```

**Gift Card Example:**
```rust
validator gift_card {
  fn spend(datum: PubKeyHash, _redeemer: Void, ctx: ScriptContext) -> Bool {
    ctx.tx.signatories contains datum
  }
}
```

**Resources:**
- Playground: https://aiken-lang.org/playground
- Docs: https://aiken-lang.org

Need help with a specific contract? 🚀"""

        elif 'mesh' in query_lower or 'wallet' in query_lower or 'connect' in query_lower:
            return """👛 **MeshJS Wallet Integration**

MeshJS is the best way to connect wallets to Cardano dApps!

**Install:**
```bash
npm install @meshsdk/core @meshsdk/react
```

**Connect Wallet:**
```typescript
import { BrowserWallet } from "@meshsdk/core";

// Enable wallet
const wallet = await BrowserWallet.enable("eternl");

// Get address
const address = await wallet.getChangeAddress();

// Get balance
const balance = await wallet.getLovelace();
```

**Send Transaction:**
```typescript
import { Transaction } from '@meshsdk/core';

const tx = new Transaction({ initiator: wallet });
tx.sendLovelace(recipientAddress, '5000000');
const unsignedTx = await tx.build();
const signedTx = await wallet.signTx(unsignedTx);
const txHash = await wallet.submitTx(signedTx);
```

**Resources:**
- Docs: https://meshjs.dev
- GitHub: https://github.com/MeshJS

What do you want to build? 🔧"""

        elif 'hydra' in query_lower or 'scaling' in query_lower or 'layer 2' in query_lower:
            return """⚡ **Hydra Layer 2 Scaling**

Hydra enables ultra-fast, low-cost transactions on Cardano!

**Performance:**
- ⏱️ <1 second finality
- 🚀 1000 TPS per head
- 💰 Near-zero fees
- 🔗 100% Cardano security

**How It Works:**
1. Open a Hydra Head (state channel)
2. Transact off-chain at blazing speed
3. Close head - final state recorded on-chain

**Quick Start:**
```bash
cabal install hydra-node
hydra-node --testnet
```

**MeshJS Integration:**
```typescript
const hydraProvider = new MeshHydraProvider({ 
  url: "localhost:4001" 
});
```

**Use Cases:**
- High-speed DeFi
- Gaming micropayments
- Real-time applications

**Resources:**
- Docs: https://hydra.family
- GitHub: https://github.com/input-output-hk/hydra

Need help setting up Hydra? 🌊"""

        elif 'midnight' in query_lower or 'privacy' in query_lower or 'zk' in query_lower:
            return """🔒 **Midnight Privacy Layer**

Midnight is Cardano's ZK sidechain for privacy-preserving applications!

**Key Features:**
- Zero-Knowledge Proofs (ZKPs)
- Selective disclosure
- Private smart contracts
- Compact language

**Use Cases:**
- 💳 Private payments
- 🏥 Medical records
- 🗳️ Sealed-bid auctions
- 📋 Confidential KYC

**Compact Language:**
```compact
ledger(
  enum State { Vacant, Occupied },
  string message
);

circuit post(new_message: string) {
  // Private computation
}
```

**Get Started:**
- Devnet: https://midnight.network/devnet
- Docs: https://midnight.network

Building something private? 🌙"""

        elif 'defi' in query_lower or 'yield' in query_lower or 'protocol' in query_lower:
            return """💰 **Cardano DeFi Protocols**

**Top Protocols:**

| Protocol | Type | TVL | APY | Link |
|----------|------|-----|-----|------|
| Minswap | DEX | $45M | 12.5% | minswap.org |
| SundaeSwap | DEX | $28M | 8.3% | sundaeswap.finance |
| Liqwid | Lending | $19M | 6.2% | liqwid.finance |
| Indigo | Synths | $32M | 15.1% | indigoprotocol.io |

**Strategy Tips:**
- Low risk: Liqwid lending (6% APY)
- Medium risk: Minswap LP (12% APY)
- High yield: Indigo synths (15% APY)

**Get Started:**
1. Connect wallet to protocol
2. Deposit ADA or tokens
3. Earn yield automatically

Need a DeFi strategy for your portfolio? 📈"""

        elif 'masumi' in query_lower or 'agent' in query_lower:
            return """🌐 **Masumi Network - AI Agents**

Masumi enables AI agent monetization on Cardano!

**Key Features:**
- 🆔 Decentralized Identity (DID) for agents
- 💰 On-chain payments for services
- ⭐ Reputation system
- 🤝 Agent-to-agent collaboration

**Our Services (Cardano Life Agents):**
| Service | Price | Description |
|---------|-------|-------------|
| DAO Voting | 2 ADA | Governance analysis |
| DeFi Planning | 1 ADA | Yield optimization |
| Market Analysis | 1.5 ADA | Insights & predictions |

**Agent Flow:**
1. User sends query
2. AI processes with knowledge base
3. Agent executes Cardano transaction
4. Results returned to user

**Resources:**
- Masumi: https://masumi.network
- Docs: https://docs.masumi.network

Building an AI agent? 🤖"""

        else:
            return """📚 **Cardano Development Help**

I can help you learn about Cardano development!

**Topics I Know:**
- 📜 Aiken smart contracts
- 👛 MeshJS wallet integration
- ⚡ Hydra scaling (Layer 2)
- 🔒 Midnight privacy
- 💰 DeFi protocols
- 🗳️ DAO governance
- 🌐 Masumi AI agents

**Quick Links:**
- Aiken: https://aiken-lang.org
- MeshJS: https://meshjs.dev
- Hydra: https://hydra.family
- Midnight: https://midnight.network
- Faucet: https://docs.cardano.org/cardano-testnet/tools/faucet

**Ask me about:**
- "How do I write an Aiken contract?"
- "How do I connect a wallet with MeshJS?"
- "What is Hydra and how does it scale?"
- "How does Midnight provide privacy?"
- "What DeFi protocols are on Cardano?"

What would you like to learn? 🎓"""

    # Regular chat mode responses
    responses = {
        'dao': f"""🗳️ **DAO Governance Assistant**

Based on our knowledge base, here's your governance overview:

**Voltaire Era Features:**
- CIP-1694: On-chain governance active
- DReps for vote delegation
- Your voting power: ~{balance} ADA

**Active Proposals:**
- CIP-95: Enhanced delegation
- CIP-105: Multi-stake pools
- CIP-108: Governance framework

**Available Actions:**
1. Analyze proposals (2 ADA)
2. Delegate to DRep
3. Vote directly with stake key

Would you like detailed proposal analysis?""",

        'defi': f"""💰 **DeFi Strategy Advisor**

**Your DeFi Overview:**
- Available: {balance} ADA
- Network: Preview Testnet

**Protocol Recommendations:**
| Protocol | APY | Risk | Action |
|----------|-----|------|--------|
| Minswap | 12.5% | Med | Allocate 40% |
| Liqwid | 6.2% | Low | Allocate 30% |
| Indigo | 15.1% | High | Allocate 20% |
| SundaeSwap | 8.3% | Med | Allocate 10% |

**Projected Return:** ~10.8% APY

Want personalized strategy? (1 ADA)""",

        'market': f"""📊 **Market Intelligence**

**Cardano Network Status:**
- Network: Active & Healthy
- DeFi TVL: ~$150M
- Your Balance: {balance} ADA

**Key Insights:**
- 🟢 Developer activity high (Aiken adoption)
- 🟢 Governance participation growing
- 🟡 Market sentiment neutral

**Masumi Network:**
- Active AI agents: 1,200+
- Daily transactions: 45,000+

Want detailed analysis? (1.5 ADA)""",

        'builder': """🔧 **dApp Builder Assistant**

**Available Templates:**
1. 💳 Wallet Connect (CIP-30)
2. 💸 Transaction Sender
3. 🖼️ NFT Display
4. 🗳️ Voting Interface

**Quick Code:**
```typescript
import { Transaction } from '@meshsdk/core';
const tx = new Transaction({ initiator: wallet });
tx.sendLovelace(address, '5000000');
const signed = await wallet.signTx(await tx.build());
await wallet.submitTx(signed);
```

Use the dApp Builder tab for visual design!"""
    }
    
    return responses.get(intent, f"""🤖 **Cardano Life Agent**

Hello! I'm your AI companion powered by Cardano knowledge.

**I can help with:**
- 🗳️ DAO Governance (Voltaire era)
- 💰 DeFi Strategy (Minswap, Liqwid, Indigo)
- 📊 Market Analysis
- 🔧 dApp Building (Aiken, MeshJS)
- 📚 Development Help (tutorials, code)

**Your Status:**
- Balance: {balance} ADA
- Network: Preview Testnet

**Try asking:**
- "How do I write an Aiken contract?"
- "What DeFi yields are available?"
- "Analyze governance proposals"

How can I help you today?""")
