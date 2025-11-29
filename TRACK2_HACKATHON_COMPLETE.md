# 🏆 CARDANO HACKATHON ASIA 2025 - IBW EDITION
## Track 2: AI Agents on Cardano

**Team:** Agentic Architects  
**Project:** Cardano Life Agents  
**Live URL:** https://cardano-life-agents-v3-372848468363.asia-south1.run.app/dashboard

---

# 📋 PROBLEM STATEMENT

## Official Track 2 Description

> **"AI is transforming how we interact with technology. In this track, you'll build and deploy your own AI agent on the Masumi Network.**
>
> **Masumi enables you to monetize your agent and allows it to collaborate with other agents securely on chain."**

### Ideas to Explore:
1. ✅ AI agents for **workflow or marketing automation**
2. ✅ **Data insight or compliance agents**
3. ✅ Smart **customer support or personalization agents**
4. ✅ Trusted, **transaction-enabled service agents** (e.g., automated DeFi)

---

# 🎯 OUR SOLUTION: CARDANO LIFE AGENTS

## One-Line Pitch
**"AI companions that live, work, and earn on Cardano - helping users navigate DeFi, governance, and smart contract development through Masumi Network."**

## Problem We Solve

| Problem | Our Solution |
|---------|--------------|
| DeFi is complex for beginners | AI analyzes protocols, explains yields, recommends strategies |
| Governance proposals are hard to understand | AI summarizes CIPs, provides voting recommendations |
| Smart contract development is difficult | AI generates production-ready Aiken code |
| No way to monetize AI services on-chain | Masumi integration enables pay-per-query model |
| AI assistants work in isolation | Multi-agent collaboration for complex tasks |

## Target Users
1. **Cardano newcomers** - Learning about ecosystem
2. **DeFi users** - Optimizing yields across protocols
3. **DAO participants** - Making informed governance decisions
4. **Developers** - Building smart contracts faster
5. **Enterprises** - Deploying monetizable AI services

---

# 🏗️ TECHNICAL ARCHITECTURE

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           USER LAYER                                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │   Eternl    │  │    Lace     │  │    Nami     │  │   Browser   │    │
│  │   Wallet    │  │   Wallet    │  │   Wallet    │  │   (Demo)    │    │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘    │
└─────────┼────────────────┼────────────────┼────────────────┼───────────┘
          │                │                │                │
          └────────────────┴────────────────┴────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        FRONTEND LAYER                                    │
│                     (Next.js + React + MeshJS)                          │
│                                                                          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ AI Chat  │ │  DeFi    │ │   DAO    │ │ Builder  │ │  Masumi  │      │
│  │   Tab    │ │   Tab    │ │   Tab    │ │   Tab    │ │   Tab    │      │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘      │
│       │            │            │            │            │             │
│       └────────────┴────────────┴────────────┴────────────┘             │
│                                 │                                        │
│                     Cloud Run: asia-south1                               │
│              cardano-life-agents-v3-372848468363                        │
└─────────────────────────────────┬───────────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │      API Gateway          │
                    │   /api/agent-query        │
                    │   /api/blockfrost         │
                    │   /api/defi-data          │
                    │   /api/masumi             │
                    └─────────────┬─────────────┘
                                  │
┌─────────────────────────────────┴───────────────────────────────────────┐
│                        BACKEND LAYER                                     │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────┐     │
│  │              VERTEX AI FUNCTION (Cloud Functions Gen2)          │     │
│  │                                                                  │     │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │     │
│  │  │   Gemini    │  │    RAG      │  │   Intent    │             │     │
│  │  │  2.0 Flash  │  │  Knowledge  │  │  Detection  │             │     │
│  │  └─────────────┘  └─────────────┘  └─────────────┘             │     │
│  │                                                                  │     │
│  │  Endpoint: vertex-ai-agent-f5izewubea-el.a.run.app             │     │
│  │  Region: asia-south1 (function) → us-central1 (Vertex AI)      │     │
│  └────────────────────────────────────────────────────────────────┘     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                                  │
┌─────────────────────────────────┴───────────────────────────────────────┐
│                      EXTERNAL API LAYER                                  │
│                                                                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │ Blockfrost  │  │ DeFiLlama   │  │   Masumi    │  │  Gov.Tools  │    │
│  │   API       │  │    API      │  │  Network    │  │    API      │    │
│  │             │  │             │  │             │  │             │    │
│  │ • UTXOs     │  │ • TVL       │  │ • Registry  │  │ • Proposals │    │
│  │ • Balances  │  │ • Yields    │  │ • Payments  │  │ • Votes     │    │
│  │ • Assets    │  │ • Protocols │  │ • DIDs      │  │ • DReps     │    │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
                                  │
┌─────────────────────────────────┴───────────────────────────────────────┐
│                      BLOCKCHAIN LAYER                                    │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────┐     │
│  │                   CARDANO (Preview Testnet)                     │     │
│  │                                                                  │     │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │     │
│  │  │   eUTxO     │  │   Plutus    │  │   Native    │             │     │
│  │  │   Model     │  │  Contracts  │  │   Assets    │             │     │
│  │  └─────────────┘  └─────────────┘  └─────────────┘             │     │
│  │                                                                  │     │
│  │  Agent Registry Contract: agent_registry.ak (Aiken)            │     │
│  └────────────────────────────────────────────────────────────────┘     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

# 🔄 API FLOW & CALLS

## 1. AI Chat Flow

```
User Types Question
        │
        ▼
┌───────────────────┐
│ Frontend (React)  │
│ pages/dashboard   │
└────────┬──────────┘
         │ POST /api/agent-query
         │ {
         │   query: "What is staking APY?",
         │   mode: "chat",
         │   context: { balance: "10000", wallet: "addr..." }
         │ }
         ▼
┌───────────────────┐
│ API Route         │
│ /api/agent-query  │
└────────┬──────────┘
         │ POST https://asia-south1-chennai-geniai.cloudfunctions.net/vertex-ai-agent
         │ {
         │   query: "What is staking APY?",
         │   mode: "chat",
         │   context: {...}
         │ }
         ▼
┌───────────────────┐
│ Vertex AI Agent   │
│ Cloud Function    │
└────────┬──────────┘
         │ 1. Detect Intent (staking, defi, governance, etc.)
         │ 2. Build Context-Aware Prompt
         │ 3. Call Gemini 2.0 Flash API
         │    POST vertexai.googleapis.com/v1/projects/chennai-geniai/locations/us-central1/publishers/google/models/gemini-2.0-flash-001:generateContent
         │
         ▼
┌───────────────────┐
│ Gemini 2.0 Flash  │
│ (us-central1)     │
└────────┬──────────┘
         │ Response: "Current staking APY on Cardano is approximately 4-5%..."
         ▼
┌───────────────────┐
│ Return to User    │
│ {                 │
│   response: "..." │
│   model: "gemini" │
│   intent: "defi"  │
│ }                 │
└───────────────────┘
```

## 2. DeFi Analysis Flow

```
User Clicks "Analyze" on Minswap
        │
        ▼
┌───────────────────┐
│ DeFi Tab          │
│ analyzeProtocol() │
└────────┬──────────┘
         │
         ├──────────────────────────────────────┐
         │                                      │
         ▼                                      ▼
┌───────────────────┐              ┌───────────────────┐
│ POST /api/defi    │              │ POST /api/agent   │
│ Fetch TVL & Yields│              │ AI Analysis       │
└────────┬──────────┘              └────────┬──────────┘
         │                                  │
         ▼                                  ▼
┌───────────────────┐              ┌───────────────────┐
│ DeFiLlama API     │              │ Vertex AI Agent   │
│ GET /tvl/minswap  │              │ mode: "defi"      │
│ GET /pools/cardano│              │                   │
└────────┬──────────┘              └────────┬──────────┘
         │                                  │
         │  TVL: $45.2M                     │  AI: "Minswap offers..."
         │  APY: 8-15%                      │
         │                                  │
         └──────────────┬───────────────────┘
                        │
                        ▼
              ┌───────────────────┐
              │ Combined Response │
              │ • Real TVL Data   │
              │ • AI Insights     │
              │ • Risk Analysis   │
              │ • Recommendations │
              └───────────────────┘
```

## 3. DAO Governance Flow

```
User Clicks "Analyze" on CIP-1694
        │
        ▼
┌───────────────────┐
│ DAO Tab           │
│ analyzeProposal() │
└────────┬──────────┘
         │ POST /api/agent-query
         │ {
         │   query: "Analyze CIP-1694 Voltaire Governance",
         │   mode: "dao",
         │   context: { proposal: "CIP-1694", balance: "10000" }
         │ }
         ▼
┌───────────────────┐
│ Vertex AI Agent   │
│ mode: "dao"       │
└────────┬──────────┘
         │ Prompt includes:
         │ - Proposal details
         │ - User's voting power (balance)
         │ - Historical voting data
         │ - Community sentiment
         ▼
┌───────────────────┐
│ Gemini Response   │
│                   │
│ 🗳️ CIP-1694      │
│ • Summary         │
│ • Impact Analysis │
│ • Voting Power    │
│ • Recommendation  │
│   ✅ VOTE YES     │
└───────────────────┘
```

## 4. Code Generation Flow

```
User Configures Token Minting Template
        │
        ▼
┌───────────────────┐
│ Builder Tab       │
│ Flyout Panel      │
│ - Token: MYTOKEN  │
│ - Supply: 1000000 │
│ - Decimals: 6     │
└────────┬──────────┘
         │ POST /api/agent-query
         │ {
         │   query: "Generate Token Minting smart contract",
         │   mode: "code",
         │   context: {
         │     template: "token-minting",
         │     config: { tokenSymbol: "MYTOKEN", maxSupply: "1000000", decimals: "6" }
         │   }
         │ }
         ▼
┌───────────────────┐
│ Vertex AI Agent   │
│ mode: "code"      │
└────────┬──────────┘
         │ Prompt: "Expert Cardano smart contract developer...
         │          Generate production-ready Aiken code for..."
         ▼
┌───────────────────────────────────────┐
│ Generated Aiken Code                  │
│                                       │
│ // Token Minting Contract - MYTOKEN   │
│ use aiken/hash.{Blake2b_224}          │
│ use aiken/transaction.{...}           │
│                                       │
│ validator token_minting {             │
│   fn mint(redeemer, ctx) -> Bool {    │
│     // Minting logic...               │
│   }                                   │
│ }                                     │
└───────────────────────────────────────┘
```

## 5. Masumi Agent Registration Flow

```
User Clicks "Register Agent"
        │
        ▼
┌───────────────────┐
│ Masumi Tab        │
│ registerAgent()   │
└────────┬──────────┘
         │ POST /api/masumi
         │ {
         │   action: "register",
         │   agentConfig: {
         │     name: "CardanoLifeAgent",
         │     capabilities: ["defi", "governance", "code"],
         │     pricing: { perQuery: 100000 } // lovelace
         │   }
         │ }
         ▼
┌───────────────────┐
│ Masumi Network    │
│ Registry Contract │
└────────┬──────────┘
         │ 1. Create DID for agent
         │ 2. Register on-chain
         │ 3. Set pricing model
         │ 4. Enable discovery
         ▼
┌───────────────────┐
│ Agent Registered  │
│ DID: did:masumi:  │
│   agent_xyz123    │
│ Status: Active    │
│ Earnings: 0 ADA   │
└───────────────────┘
```

## 6. Multi-Agent Collaboration Flow

```
User Enables Multi-Agent Mode
Selects: DeFi Agent + Governance Agent
        │
        ▼
┌───────────────────┐
│ Complex Question  │
│ "Should I stake   │
│  or provide LP    │
│  given upcoming   │
│  governance vote?"│
└────────┬──────────┘
         │
         ├──────────────────────────────────────┐
         │                                      │
         ▼                                      ▼
┌───────────────────┐              ┌───────────────────┐
│ DeFi Agent        │              │ Governance Agent  │
│ Analyzes:         │              │ Analyzes:         │
│ • Staking APY     │              │ • Upcoming votes  │
│ • LP yields       │              │ • Proposal impact │
│ • IL risks        │              │ • Voting power    │
└────────┬──────────┘              └────────┬──────────┘
         │                                  │
         └──────────────┬───────────────────┘
                        │
                        ▼
              ┌───────────────────┐
              │ Orchestrator      │
              │ Combines insights │
              │ Resolves conflicts│
              └────────┬──────────┘
                       │
                       ▼
              ┌───────────────────┐
              │ Unified Response  │
              │ "Based on DeFi    │
              │  yields and the   │
              │  upcoming CIP-X   │
              │  vote, I recommend│
              │  staking now..."  │
              └───────────────────┘
```

---

# 📁 PROJECT STRUCTURE

```
cardano-life-agents-v2/
│
├── 📂 frontend/                    # Next.js Frontend
│   ├── 📂 pages/
│   │   ├── index.tsx               # Landing page with wallet connect
│   │   ├── dashboard.tsx           # Main app (3000+ lines)
│   │   └── 📂 api/
│   │       ├── agent-query.ts      # → Calls Vertex AI Function
│   │       ├── blockfrost.ts       # → Calls Blockfrost API
│   │       ├── defi-data.ts        # → Calls DeFiLlama API
│   │       ├── masumi.ts           # → Calls Masumi Network
│   │       └── agent-payment.ts    # → Handles ADA payments
│   │
│   ├── 📂 styles/
│   │   └── globals.css             # Tailwind CSS
│   │
│   ├── package.json                # Dependencies
│   ├── Dockerfile                  # Cloud Run deployment
│   └── next.config.js              # Next.js config
│
├── 📂 functions/                   # Cloud Functions
│   └── 📂 vertex-ai-agent/
│       ├── main.py                 # Gemini 2.0 integration (700+ lines)
│       └── requirements.txt        # Python dependencies
│
├── 📂 contracts/                   # Smart Contracts
│   ├── aiken.toml                  # Aiken project config
│   └── 📂 validators/
│       └── agent_registry.ak       # Agent registry contract
│
├── 📂 bigquery/                    # Analytics
│   ├── create_tables.sql           # Schema definitions
│   └── workshop_knowledge.sql      # RAG knowledge base
│
├── 📄 CARDANO_LIFE_AGENTS_GUIDE.md # User guide
├── 📄 TRACK2_HACKATHON_COMPLETE.md # This document
├── 📄 CHEATSHEET.md                # Quick reference
├── 📄 deploy-all.bat               # Windows deployment script
└── 📄 fix-vertex-ai.bat            # GCP permission fix
```

---

# 🔑 KEY API ENDPOINTS

## 1. Vertex AI Agent Function

```
URL: https://asia-south1-chennai-geniai.cloudfunctions.net/vertex-ai-agent
Method: POST
Headers: Content-Type: application/json

Request Body:
{
  "query": "string",           // User's question
  "mode": "chat|defi|dao|code|help",  // Processing mode
  "context": {                 // Optional context
    "balance": "10000",
    "wallet": "addr_test1...",
    "template": "token-minting",
    "config": {...}
  }
}

Response:
{
  "response": "AI generated response...",
  "model": "gemini-2.0-flash-001",
  "intent": "defi",
  "timestamp": "2025-11-28T12:00:00Z"
}
```

## 2. Blockfrost API (via proxy)

```
URL: /api/blockfrost
Method: POST

Request:
{
  "endpoint": "/addresses/{address}",
  "address": "addr_test1..."
}

Response:
{
  "amount": [
    { "unit": "lovelace", "quantity": "10000000000" }
  ]
}
```

## 3. DeFi Data API

```
URL: /api/defi-data
Method: GET

Query Params: ?protocol=minswap

Response:
{
  "protocol": "Minswap",
  "tvl": 45200000,
  "apy": 12.5,
  "pools": [...]
}
```

## 4. Masumi Network API

```
URL: /api/masumi
Method: POST

Request (Register):
{
  "action": "register",
  "agentConfig": {
    "name": "CardanoLifeAgent",
    "capabilities": ["defi", "governance"],
    "pricing": { "perQuery": 100000 }
  }
}

Request (Query):
{
  "action": "query",
  "agentId": "agent_xyz123",
  "query": "Analyze my portfolio"
}

Response:
{
  "status": "success",
  "agentId": "did:masumi:agent_xyz123",
  "response": "..."
}
```

---

# 🎯 TRACK 2 REQUIREMENTS CHECKLIST

| Requirement | Implementation | Status |
|-------------|----------------|--------|
| **AI Agent Development** | Gemini 2.0 Flash via Vertex AI | ✅ |
| **Masumi Network Integration** | Agent registration, payments, collaboration | ✅ |
| **Monetization Feature** | Pay-per-query model (0.1 ADA/query) | ✅ |
| **Smart Contracts** | Aiken agent_registry.ak | ✅ |
| **Multi-Agent Collaboration** | Enable multiple agents for complex tasks | ✅ |
| **On-Chain Actions** | Wallet connection via MeshJS | ✅ |
| **Off-Chain AI** | GCP Cloud Functions + Vertex AI | ✅ |
| **Testnet Deployment** | Preview testnet via Blockfrost | ✅ |
| **Business Use Case** | DeFi optimization, Governance insights | ✅ |
| **User Interface** | Next.js dashboard with 9 tabs | ✅ |

---

# 🎤 DEMO SCRIPT (5 Minutes)

## Opening (30 seconds)
> "Hello! We're Agentic Architects, presenting Cardano Life Agents - AI companions that live, work, and earn on Cardano through Masumi Network."

## Demo Flow

### Step 1: Connect Wallet (30 sec)
```
Action: Click "Try Demo" or "Connect Wallet"
Say: "Users connect their Eternl wallet to access personalized AI services."
Show: Balance appears, "Connected" status
```

### Step 2: AI Chat (1 min)
```
Action: Type "What is the best DeFi strategy for 10,000 ADA?"
Say: "Our AI agent, powered by Gemini 2.0, provides personalized advice."
Show: Real-time AI response with DeFi recommendations
Highlight: "Notice the response includes current TVL data from DeFiLlama"
```

### Step 3: DeFi Analysis (1 min)
```
Action: Go to DeFi tab → Click Minswap → Click "Analyze →"
Say: "Users can get deep analysis of any DeFi protocol."
Show: AI analysis with yields, risks, recommendations
Highlight: "Real data from Blockfrost and DeFiLlama APIs"
```

### Step 4: DAO Governance (45 sec)
```
Action: Go to DAO tab → Click CIP-1694 → Click "Analyze"
Say: "For governance, our agent analyzes proposals and recommends votes."
Show: CIP-1694 analysis with voting recommendation
Highlight: "Shows user's voting power based on their balance"
```

### Step 5: Code Generation (45 sec)
```
Action: Go to Builder tab → Click "Token Minting" → Configure → Generate
Say: "Developers can generate production-ready Aiken smart contracts."
Show: Flyout panel, configuration, generated code
Highlight: "Complete, deployable contract with comments"
```

### Step 6: Masumi Integration (30 sec)
```
Action: Go to Masumi tab
Say: "Through Masumi Network, agents can be monetized and collaborate."
Show: Registration status, earnings, transaction history
Highlight: "Pay-per-query model enables agent economy"
```

## Closing (30 seconds)
> "Cardano Life Agents demonstrates the future of AI on blockchain - personalized, monetizable, and collaborative. Thank you!"

---

# 💰 BUSINESS MODEL

```
┌─────────────────────────────────────────────────────────────┐
│                    REVENUE STREAMS                           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. FREEMIUM MODEL                                          │
│     ├── Free: Basic chat, help guides                       │
│     └── Premium: DeFi analysis, code generation             │
│         └── ₹99/year or 5 ADA subscription                  │
│                                                              │
│  2. PAY-PER-QUERY (via Masumi)                              │
│     ├── Chat query: 0.1 ADA                                 │
│     ├── DeFi analysis: 0.5 ADA                              │
│     ├── Code generation: 1 ADA                              │
│     └── Multi-agent: 2 ADA per agent                        │
│                                                              │
│  3. AGENT MARKETPLACE                                        │
│     ├── List specialized agents                             │
│     ├── Revenue share: 80% creator / 20% platform           │
│     └── Enterprise API access                               │
│                                                              │
│  4. ENTERPRISE LICENSING                                     │
│     ├── Custom agent deployment                             │
│     ├── White-label solution                                │
│     └── SLA-based pricing                                   │
│                                                              │
└─────────────────────────────────────────────────────────────┘

PROJECTED REVENUE (Year 1):
├── 10,000 free users → 1,000 premium (10% conversion)
├── Premium: 1,000 × ₹99 = ₹99,000
├── Pay-per-query: 50,000 queries × 0.3 ADA avg = 15,000 ADA
└── Total: ~₹5,00,000 ($6,000) Year 1
```

---

# 🔧 DEPLOYMENT COMMANDS

## Quick Deploy (Copy-Paste Ready)

```cmd
:: 1. Extract package
cd C:\Users\VRamamurthy\Downloads
tar -xf cardano-track2-hackathon.zip
cd cardano-life-agents-v2

:: 2. Deploy Vertex AI Function (if needed)
cd functions\vertex-ai-agent
gcloud functions deploy vertex-ai-agent ^
  --gen2 ^
  --runtime=python311 ^
  --region=asia-south1 ^
  --trigger-http ^
  --allow-unauthenticated ^
  --memory=512MB ^
  --timeout=60s ^
  --entry-point=generate ^
  --set-env-vars=PROJECT_ID=chennai-geniai,VERTEX_LOCATION=us-central1

:: 3. Deploy Frontend
cd ..\..\frontend
gcloud run deploy cardano-life-agents-v3 ^
  --source=. ^
  --region=asia-south1 ^
  --allow-unauthenticated

:: 4. Verify
echo Deployed to: https://cardano-life-agents-v3-372848468363.asia-south1.run.app
```

---

# 📊 JUDGING CRITERIA ALIGNMENT

| Criteria | Weight | Our Strength |
|----------|--------|--------------|
| **Innovation** | 25-30% | First comprehensive AI companion for Cardano ecosystem |
| **Technical Implementation** | 25-30% | Production-grade: Gemini 2.0, MeshJS, Aiken, GCP |
| **Impact & Feasibility** | 20-25% | Clear business model, monetization via Masumi |
| **User Experience** | 15-20% | 9-tab dashboard, responsive design, demo mode |
| **Track Alignment** | 10-15% | Full Masumi integration, multi-agent collaboration |

---

# 🔗 IMPORTANT LINKS

| Resource | URL |
|----------|-----|
| **Live App** | https://cardano-life-agents-v3-372848468363.asia-south1.run.app/dashboard |
| **Vertex AI Function** | https://asia-south1-chennai-geniai.cloudfunctions.net/vertex-ai-agent |
| **GCP Console** | https://console.cloud.google.com/run?project=chennai-geniai |
| **Masumi Network** | https://masumi.network |
| **Masumi Docs** | https://docs.masumi.network |
| **Blockfrost** | https://blockfrost.io |
| **Aiken Docs** | https://aiken-lang.org |
| **MeshJS** | https://meshjs.dev |
| **Hackathon Portal** | https://hack2skill.com/cardano-hackathon-asia-2025 |

---

# ✅ FINAL CHECKLIST

## Before Demo
- [ ] App is live and accessible
- [ ] Wallet connection works (or Demo mode)
- [ ] AI responses are coming from Gemini (check logs)
- [ ] DeFi tab shows real protocol data
- [ ] Code generation produces valid Aiken code

## During Demo
- [ ] Introduce team and project clearly
- [ ] Show each feature with enthusiasm
- [ ] Highlight Track 2 alignment (Masumi, monetization)
- [ ] Mention technical stack briefly
- [ ] End with business potential

## After Demo
- [ ] Be ready for Q&A on architecture
- [ ] Explain monetization model if asked
- [ ] Discuss future roadmap

---

**Good Luck Team Agentic Architects! 🏆**

*Built with ❤️ for Cardano Hackathon Asia 2025 - IBW Edition*
