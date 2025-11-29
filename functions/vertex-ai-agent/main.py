import functions_framework
import json
import os

PROJECT_ID = os.environ.get('PROJECT_ID', 'chennai-geniai')
# IMPORTANT: Vertex AI Gemini models are only available in specific regions
# asia-south1 does NOT have Gemini - must use us-central1
VERTEX_LOCATION = os.environ.get('VERTEX_LOCATION', 'us-central1')
LOCATION = os.environ.get('LOCATION', 'asia-south1')

# ═══════════════════════════════════════════════════════════════
# COMPREHENSIVE RAG KNOWLEDGE BASE - ALL 7 WORKSHOPS
# ═══════════════════════════════════════════════════════════════
CARDANO_KNOWLEDGE = """
═══════════════════════════════════════════════════════════════
CARDANO HACKATHON ASIA 2025 - COMPLETE KNOWLEDGE BASE
Track 2: AI Agents on Cardano | Prize: $65,000
═══════════════════════════════════════════════════════════════

══════════════════════════════════════════════════════════════
WORKSHOP 1: CARDANO DEVELOPMENT FUNDAMENTALS
══════════════════════════════════════════════════════════════

eUTxO MODEL (Extended UTXO):
• Unlike Ethereum's account model, Cardano uses UTxO (Unspent Transaction Outputs)
• Benefits: No gas wars, true parallelism, predictable fees before submission
• Each UTxO has: Address, Value (ADA + tokens), Optional Datum (data)
• Transactions consume UTxOs and create new ones atomically
• Script UTxOs require: Datum (locked data), Redeemer (unlock proof), Script (validator)

OUROBOROS PROOF-OF-STAKE:
• Provably secure PoS consensus protocol
• Stake ADA = chance to create blocks proportional to stake
• Delegation: Stake to pools without losing custody (4-5% APY)
• Epochs: 5-day periods for rewards distribution
• No slashing risk - stake is always safe

CARDANO NETWORKS:
• Mainnet: Production network (real ADA)
• Preview: Testing network (faster epochs)
• Preprod: Pre-production testing
• Testnet Faucet: https://docs.cardano.org/cardano-testnet/tools/faucet

DEVELOPMENT TOOLS:
• Aiken: Modern smart contract language (recommended)
• Plutus: Haskell-based original contracts
• Cardano CLI: Command-line blockchain interaction
• MeshJS: JavaScript/TypeScript SDK

══════════════════════════════════════════════════════════════
WORKSHOP 2: BUILDING dAPPS WITH MESHJS
══════════════════════════════════════════════════════════════

MESHJS OVERVIEW (https://meshjs.dev):
• Best wallet connector for Cardano dApps
• Supports: Eternl, Nami, Flint, Lace, Yoroi
• CIP-30 compliant wallet interactions
• Transaction building, signing, submission

INSTALLATION:
npm install @meshsdk/core @meshsdk/react

WALLET CONNECTION:
import { BrowserWallet } from "@meshsdk/core";

// Check available wallets
const wallets = BrowserWallet.getInstalledWallets();

// Connect to Eternl
const wallet = await BrowserWallet.enable("eternl");

// Get wallet info
const address = await wallet.getChangeAddress();
const lovelace = await wallet.getLovelace();
const balance = parseInt(lovelace) / 1000000; // Convert to ADA

SEND TRANSACTION:
import { Transaction } from '@meshsdk/core';

const tx = new Transaction({ initiator: wallet });
tx.sendLovelace(recipientAddress, '5000000'); // 5 ADA
const unsignedTx = await tx.build();
const signedTx = await wallet.signTx(unsignedTx);
const txHash = await wallet.submitTx(signedTx);

QUERY BLOCKCHAIN (Blockfrost):
const response = await fetch(
  `https://cardano-preview.blockfrost.io/api/v0/addresses/${address}/utxos`,
  { headers: { project_id: 'previewXXXXXX' } }
);
const utxos = await response.json();

══════════════════════════════════════════════════════════════
WORKSHOP 3: AI AGENTS ON CARDANO (TRACK 2)
══════════════════════════════════════════════════════════════

MASUMI NETWORK (https://masumi.network):
• Decentralized AI agent marketplace on Cardano
• Features: Agent DIDs, payments, reputation, collaboration
• Monetize AI services with ADA payments
• Agent-to-agent communication protocols

AI AGENT ARCHITECTURE:
User Query → AI Agent → Knowledge Base (RAG) → Cardano Transaction → On-chain Result

SERVICE PRICING MODEL:
| Service | Price | Description |
|---------|-------|-------------|
| DAO Voting | 2 ADA | Governance analysis |
| DeFi Planning | 1 ADA | Yield optimization |
| Market Analysis | 1.5 ADA | Predictions |
| Code Generation | 0.5 ADA | Smart contracts |

WINNING HACKATHON IDEAS:
1. Resume Screening Agent - Privacy-preserving hiring
2. Finance Buddy - Automated payments and savings
3. Study Agent - Learn-to-earn with ADA rewards
4. Health Coach - Medical data with Midnight privacy
5. DAO Advisor - Governance proposal analysis

AGENT CAPABILITIES:
• Natural language understanding (Gemini 2.0)
• Cardano blockchain interaction (MeshJS)
• Smart contract execution (Aiken)
• Multi-agent collaboration (Masumi)

══════════════════════════════════════════════════════════════
WORKSHOP 4: AIKEN SMART CONTRACTS (DEEP DIVE)
══════════════════════════════════════════════════════════════

WHY AIKEN:
• 10x less code than Plutus
• Human-readable syntax (Rust-like)
• Built-in testing framework
• Fast compilation
• Active community

INSTALLATION:
curl -sSfL https://install.aiken-lang.org | bash
aiken --version  # Verify installation

PROJECT COMMANDS:
ak new project-name    # Create new project
ak check               # Run tests
ak build               # Compile to Plutus Core
ak address             # Generate script address

BASIC VALIDATOR (Always Succeeds):
validator hello_cardano {
  fn spend(_datum: Void, _redeemer: Void, _ctx: ScriptContext) -> Bool {
    true
  }
}

GIFT CARD EXAMPLE:
validator gift_card {
  fn spend(datum: PubKeyHash, _redeemer: Void, ctx: ScriptContext) -> Bool {
    let Transaction { extra_signatories, .. } = ctx.transaction
    list.has(extra_signatories, datum)
  }
}

TOKEN MINTING:
validator token_minting(admin: PubKeyHash) {
  fn mint(redeemer: TokenAction, ctx: ScriptContext) -> Bool {
    let is_admin = list.has(ctx.transaction.extra_signatories, admin)
    when redeemer is {
      MintTokens { amount } -> is_admin && amount > 0
      BurnTokens { amount } -> amount > 0
    }
  }
}

VESTING CONTRACT:
validator vesting {
  fn spend(datum: VestingDatum, _redeemer: Void, ctx: ScriptContext) -> Bool {
    let current_time = get_validity_range_start(ctx)
    let cliff_passed = current_time >= datum.start_time + datum.cliff
    let is_beneficiary = list.has(ctx.transaction.extra_signatories, datum.beneficiary)
    cliff_passed && is_beneficiary
  }
}

RESOURCES:
• Playground: https://aiken-lang.org/playground
• Documentation: https://aiken-lang.org
• GitHub: https://github.com/aiken-lang/aiken

══════════════════════════════════════════════════════════════
WORKSHOP 5: MIDNIGHT PRIVACY (ZK SIDECHAIN)
══════════════════════════════════════════════════════════════

WHAT IS MIDNIGHT:
• Cardano's zero-knowledge sidechain
• Privacy-preserving smart contracts
• Selective disclosure (prove without revealing)
• Compact programming language

ZERO-KNOWLEDGE PROOFS:
• Prove statement is true without revealing underlying data
• Example: Prove you're over 18 without showing birthdate
• zk-SNARKs: Succinct Non-Interactive Arguments of Knowledge

USE CASES:
• Private payments (hide sender, receiver, amount)
• Medical records (share only necessary info)
• Sealed-bid auctions (hidden bids until reveal)
• Confidential KYC (verify identity without exposing data)
• Voting systems (anonymous but verifiable)

COMPACT LANGUAGE:
ledger(
  enum State { Vacant, Occupied },
  string message
);

circuit post(new_message: string) {
  assert ledger.state == State::Vacant;
  ledger.message = new_message;
  ledger.state = State::Occupied;
}

RESOURCES:
• Devnet: https://midnight.network/devnet
• Documentation: https://docs.midnight.network

══════════════════════════════════════════════════════════════
WORKSHOP 6: HYDRA LAYER 2 SCALING
══════════════════════════════════════════════════════════════

WHAT IS HYDRA:
• Layer 2 scaling solution for Cardano
• State channels (Hydra Heads) for off-chain transactions
• 100% secure - backed by main chain
• Massive throughput improvement

PERFORMANCE:
• Finality: <1 second (vs 20 seconds on L1)
• Throughput: 1000 TPS per head
• Scalability: Unlimited heads = unlimited TPS
• Fees: Near-zero (only pay for open/close)

HOW IT WORKS:
1. OPEN HEAD: Participants lock ADA on-chain
2. TRANSACT: Fast off-chain transactions
3. CLOSE HEAD: Final state recorded on-chain

SETUP:
cabal install hydra-node
hydra-node --testnet-magic 1 --node-socket node.socket

USE CASES:
• High-frequency DeFi trading
• Gaming micropayments
• Real-time applications
• Payment channels

MESHJS HYDRA INTEGRATION:
import { MeshHydraProvider } from '@meshsdk/hydra';

const hydraProvider = new MeshHydraProvider({ 
  url: "ws://localhost:4001"
});

RESOURCES:
• Documentation: https://hydra.family
• GitHub: https://github.com/input-output-hk/hydra

══════════════════════════════════════════════════════════════
DEFI PROTOCOLS ON CARDANO
══════════════════════════════════════════════════════════════

MINSWAP (https://minswap.org):
• Type: DEX (Decentralized Exchange)
• TVL: ~$45M
• APY: 8-15% (LP provision)
• Features: Token swaps, liquidity pools, MIN staking

SUNDAESWAP (https://sundaeswap.finance):
• Type: DEX
• TVL: ~$28M
• APY: 6-12%
• Features: Yield farming, SUNDAE rewards

LIQWID (https://liqwid.finance):
• Type: Lending Protocol
• TVL: ~$19M
• APY: 4-8% (lending), 2-5% (borrowing cost)
• Features: Supply/borrow ADA and tokens

INDIGO (https://indigoprotocol.io):
• Type: Synthetic Assets
• TVL: ~$32M
• APY: 10-20%
• Features: iAssets (synthetic stocks, commodities)

RISK CATEGORIES:
• Low Risk: Staking (4-5%), Liqwid lending (6%)
• Medium Risk: Minswap LP (12%), SundaeSwap (8%)
• High Risk: Indigo synths (15%), leveraged farming (20%+)

══════════════════════════════════════════════════════════════
DAO GOVERNANCE (VOLTAIRE ERA)
══════════════════════════════════════════════════════════════

CIP-1694 GOVERNANCE FRAMEWORK:
• On-chain governance for Cardano
• All ADA holders can participate
• Voting power = staked ADA amount

GOVERNANCE BODIES:
1. Constitutional Committee (CC): Ensures constitutional compliance
2. Delegated Representatives (DReps): Vote on behalf of delegators
3. Stake Pool Operators (SPOs): Infrastructure providers

GOVERNANCE ACTIONS:
• Treasury withdrawals
• Protocol parameter changes
• Hard forks
• Constitutional amendments

VOTING PROCESS:
1. Proposal submitted on-chain
2. Voting period opens (typically 7-30 days)
3. DReps and delegators vote
4. Quorum and threshold checked
5. Approved actions executed

CURRENT PROPOSALS (CIPs):
• CIP-95: Enhanced wallet-dApp communication
• CIP-105: Conway bootstrapping phase
• CIP-108: Governance metadata standards

CATALYST FUND:
• Treasury-funded project proposals
• Community voting with ADA
• Millions in funding per round

══════════════════════════════════════════════════════════════
USEFUL LINKS & RESOURCES
══════════════════════════════════════════════════════════════

DEVELOPMENT:
• Aiken: https://aiken-lang.org
• MeshJS: https://meshjs.dev
• Blockfrost API: https://blockfrost.io
• Cardano Docs: https://docs.cardano.org

SCALING & PRIVACY:
• Hydra: https://hydra.family
• Midnight: https://midnight.network

AI & AGENTS:
• Masumi Network: https://masumi.network
• Vertex AI: https://cloud.google.com/vertex-ai

TESTNETS:
• Faucet: https://docs.cardano.org/cardano-testnet/tools/faucet
• Preview Explorer: https://preview.cardanoscan.io
• Preprod Explorer: https://preprod.cardanoscan.io

WALLETS:
• Eternl: https://eternl.io
• Nami: https://namiwallet.io
• Lace: https://www.lace.io
"""

# Try to import Vertex AI
try:
    import vertexai
    from vertexai.generative_models import GenerativeModel, GenerationConfig
    # Use us-central1 for Vertex AI (Gemini models not available in asia-south1)
    vertexai.init(project=PROJECT_ID, location=VERTEX_LOCATION)
    VERTEX_AVAILABLE = True
    print(f"Vertex AI initialized: project={PROJECT_ID}, location={VERTEX_LOCATION}")
except Exception as e:
    VERTEX_AVAILABLE = False
    print(f"Vertex AI not available: {e}")


@functions_framework.http
def generate(request):
    """Generate AI response with RAG-enhanced Cardano knowledge using Gemini 2.0"""
    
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
        mode = request_json.get('mode', 'chat')  # chat, help, code, defi, dao
        
        if not query:
            return json.dumps({'error': 'Query is required'}), 400, headers
        
        balance = context.get('balance', '0')
        template = context.get('template', '')
        protocol = context.get('protocol', '')
        proposal = context.get('proposal', '')
        language = context.get('language', 'aiken')
        model_name = 'demo'
        
        if VERTEX_AVAILABLE:
            # Try latest Gemini models in order of preference
            model_options = [
                "gemini-2.0-flash-001",
                "gemini-1.5-flash-002", 
                "gemini-1.5-pro-002"
            ]
            
            model = None
            for model_opt in model_options:
                try:
                    model = GenerativeModel(model_opt)
                    model_name = model_opt
                    break
                except Exception:
                    continue
            
            if not model:
                return json.dumps({
                    'response': get_demo_response(intent, query, context, mode),
                    'model': 'fallback',
                    'success': True
                }), 200, headers
            
            # Generation config for better responses
            gen_config = GenerationConfig(
                temperature=0.7,
                top_p=0.95,
                max_output_tokens=2048
            )
            
            # ═══════════════════════════════════════════════════════════════
            # DEFI ANALYSIS MODE - Sophisticated financial analysis
            # ═══════════════════════════════════════════════════════════════
            if mode == 'defi' or intent == 'defi':
                prompt = f"""You are an expert Cardano DeFi analyst. Provide detailed, actionable investment analysis.

CARDANO DEFI KNOWLEDGE:
{CARDANO_KNOWLEDGE}

ANALYSIS REQUEST:
- Protocol: {protocol if protocol else 'General DeFi'}
- User Balance: {balance} ADA
- Query: {query}

PROVIDE COMPREHENSIVE ANALYSIS INCLUDING:
1. 📊 Protocol Overview (TVL, history, security audits)
2. 💰 Specific yield strategies for {balance} ADA
3. 📈 Risk-adjusted returns with exact calculations
4. ⚠️ Risk factors and mitigation strategies
5. ✅ Clear recommendation with action steps
6. 🔗 Direct links to protocols

FORMAT: Use markdown with emojis, tables where appropriate, and specific numbers.
Be precise with APY calculations and projected returns."""

            # ═══════════════════════════════════════════════════════════════
            # DAO ANALYSIS MODE - Governance proposal analysis
            # ═══════════════════════════════════════════════════════════════
            elif mode == 'dao' or intent == 'dao':
                prompt = f"""You are an expert Cardano governance analyst specializing in CIP proposals and Voltaire era governance.

CARDANO GOVERNANCE KNOWLEDGE:
{CARDANO_KNOWLEDGE}

ANALYSIS REQUEST:
- Proposal: {proposal if proposal else query}
- User Voting Power: {balance} ADA
- Query: {query}

PROVIDE COMPREHENSIVE ANALYSIS INCLUDING:
1. 📜 Proposal Summary (what it does, who proposed it)
2. 🎯 Impact Analysis (technical, economic, governance effects)
3. 👍 Arguments FOR the proposal
4. 👎 Arguments AGAINST the proposal
5. 📊 Community Sentiment (if known)
6. ✅ CLEAR RECOMMENDATION: VOTE YES or VOTE NO with reasoning
7. 🔗 Links to gov.tools, discussion forums

FORMAT: Use markdown with emojis. Be decisive in your recommendation."""

            # ═══════════════════════════════════════════════════════════════
            # CODE GENERATION MODE - Production-ready smart contracts
            # ═══════════════════════════════════════════════════════════════
            elif mode == 'code' or intent == 'code-generation':
                prompt = f"""You are an expert Cardano smart contract developer specializing in {language}.

AIKEN/CARDANO KNOWLEDGE BASE:
{CARDANO_KNOWLEDGE}

TASK: Generate a complete, production-ready smart contract

REQUIREMENTS:
- Language: {language} (modern Cardano smart contract language)
- Template type: {template if template else 'Custom contract based on query'}
- Include ALL necessary imports and type definitions
- Add comprehensive comments explaining each section
- Include usage examples with MeshJS
- Follow best practices for Cardano/eUTxO model
- Include error handling and edge cases
- Add deployment instructions

USER REQUEST:
{query}

GENERATE COMPLETE CODE:
Start with file header, then imports, then types, then validators, then tests, then deployment guide.
Use proper Aiken syntax. Make it production-ready and fully functional."""

            # ═══════════════════════════════════════════════════════════════
            # HELP MODE - Educational responses
            # ═══════════════════════════════════════════════════════════════
            elif mode == 'help':
                prompt = f"""You are a Cardano Development Expert helping hackathon participants.

KNOWLEDGE BASE (use this to answer accurately):
{CARDANO_KNOWLEDGE}

INSTRUCTIONS:
- Answer questions about Cardano development using the knowledge base
- Provide working code examples when relevant
- Include direct links to resources
- Use emojis for readability (📚🔧💡⚠️✅)
- Be encouraging and helpful
- If asked about something not in the knowledge base, acknowledge it

User Query: {query}

Provide a helpful, accurate, educational response:"""

            # ═══════════════════════════════════════════════════════════════
            # GENERAL CHAT MODE - Intelligent assistant
            # ═══════════════════════════════════════════════════════════════
            else:
                prompt = f"""You are Cardano Life Agent - an intelligent AI companion on the Cardano blockchain, powered by Masumi Network.

COMPREHENSIVE KNOWLEDGE BASE:
{CARDANO_KNOWLEDGE}

USER CONTEXT:
- Wallet: {wallet_address[:20] + '...' if wallet_address else 'Not connected'}
- Balance: {balance} ADA
- Intent detected: {intent}

YOUR CAPABILITIES:
- 🗳️ DAO governance analysis and voting recommendations
- 💰 DeFi strategy and yield optimization with specific calculations
- 📊 Market insights and protocol comparisons
- 🔧 dApp development guidance with working code
- 🤖 Masumi Network agent monetization

INSTRUCTIONS:
- ALWAYS provide substantive, helpful answers (never generic responses)
- Use emojis and markdown formatting
- Include specific numbers, calculations, and examples
- Provide direct links to resources
- For code questions, give complete working examples
- Be conversational but informative

User Query: {query}

Provide a detailed, helpful response that directly answers the question:"""

            # Generate response with Gemini
            print(f"Generating with model: {model_name}, mode: {mode}")
            try:
                response = model.generate_content(prompt, generation_config=gen_config)
                ai_response = response.text
                print(f"Gemini response length: {len(ai_response)}")
            except Exception as gen_error:
                print(f"Gemini generation error: {str(gen_error)}")
                ai_response = get_demo_response(intent, query, context, mode)
                model_name = 'fallback-error'
            
        else:
            print("VERTEX_AVAILABLE is False - using demo response")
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
            'response': get_demo_response('general', query if 'query' in dir() else '', context if 'context' in dir() else {}, 'chat'),
            'success': False
        }), 200, headers


def get_demo_response(intent, query, context, mode='chat'):
    """Generate demo responses with knowledge when Vertex AI is unavailable"""
    
    balance = context.get('balance', '0')
    template = context.get('template', '')
    query_lower = query.lower() if query else ''
    
    # CODE GENERATION MODE
    if mode == 'code' or intent == 'code-generation':
        return f"""// ═══════════════════════════════════════════════════════════════════
// 🤖 AIKEN SMART CONTRACT - {template or 'Custom Contract'}
// Generated by Cardano Life Agents AI
// Note: Vertex AI unavailable, using template
// ═══════════════════════════════════════════════════════════════════

use aiken/hash.{{Blake2b_224, Hash}}
use aiken/list
use aiken/transaction.{{ScriptContext, Spend, Transaction}}
use aiken/transaction/credential.{{VerificationKey}}

// ═══════════════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════════════

type Datum {{
  owner: Hash<Blake2b_224, VerificationKey>,
  data: ByteArray,
}}

type Redeemer {{
  Claim
  Update {{ new_data: ByteArray }}
}}

// ═══════════════════════════════════════════════════════════════════
// VALIDATOR
// ═══════════════════════════════════════════════════════════════════

validator contract {{
  fn spend(datum: Datum, redeemer: Redeemer, ctx: ScriptContext) -> Bool {{
    let ScriptContext {{ transaction, purpose }} = ctx
    expect Spend(_) = purpose
    let Transaction {{ extra_signatories, .. }} = transaction
    
    // Verify owner signed the transaction
    let is_owner_signed = list.has(extra_signatories, datum.owner)
    
    when redeemer is {{
      Claim -> is_owner_signed
      Update {{ new_data }} -> {{
        is_owner_signed && builtin.length_of_bytearray(new_data) > 0
      }}
    }}
  }}
}}

// ═══════════════════════════════════════════════════════════════════
// USAGE with cardano-cli:
// ═══════════════════════════════════════════════════════════════════
// 1. Compile: aiken build
// 2. Generate script address: cardano-cli address build-script --script-file plutus.json
// 3. Lock funds: cardano-cli transaction build --tx-out <script_addr>+<amount>
// 4. Unlock: cardano-cli transaction build --spending-tx-in-reference ...

// 🚀 Enable Vertex AI for full AI-generated contracts!
"""
    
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
