# 🚀 Cardano Life Agents - Complete Developer Walkthrough

## Hackathon: Cardano Asia 2025 | Track 2: AI Agents | Prize: $65,000
## Team: Agentic Architects

---

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Tech Stack](#tech-stack)
4. [Quick Start](#quick-start)
5. [Project Structure](#project-structure)
6. [Frontend Development](#frontend-development)
7. [Backend Services](#backend-services)
8. [AI Integration](#ai-integration)
9. [Wallet Connection](#wallet-connection)
10. [Smart Contracts](#smart-contracts)
11. [Deployment Guide](#deployment-guide)
12. [API Reference](#api-reference)
13. [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

**Cardano Life Agents** is an AI-powered digital companion platform on Cardano blockchain, integrated with the Masumi Network for agent monetization.

### Key Features:
- 💬 **AI Chat** - Gemini 2.0 Flash powered conversations
- 📚 **Help System** - RAG-powered knowledge base from hackathon workshops
- ⚙️ **Agent Config** - Customize your AI agent's personality
- 🌐 **Masumi Network** - Agent monetization with DIDs and reputation
- 💰 **DeFi Dashboard** - Cardano protocol analytics
- 🗳️ **DAO Governance** - CIP-1694 voting integration
- 🔧 **dApp Builder** - AI-assisted smart contract generation

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js)                        │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│  │ AI Chat │ │  Help   │ │  DeFi   │ │ Builder │           │
│  └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘           │
│       │           │           │           │                  │
│       └───────────┴───────────┴───────────┘                  │
│                       │                                      │
│              ┌────────┴────────┐                            │
│              │   MeshJS SDK    │                            │
│              │ Wallet Connect  │                            │
│              └────────┬────────┘                            │
└──────────────────────┼──────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
┌───────────────┐ ┌──────────┐ ┌─────────────┐
│ Vertex AI     │ │ BigQuery │ │   Agent     │
│ Agent         │ │ ML       │ │ Orchestrator│
│ (Gemini 2.0)  │ │ Predict  │ │             │
└───────┬───────┘ └────┬─────┘ └──────┬──────┘
        │              │              │
        └──────────────┼──────────────┘
                       │
                       ▼
            ┌─────────────────────┐
            │  Cardano Blockchain │
            │  (Preview Testnet)  │
            │  + Masumi Network   │
            └─────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, React 18, TypeScript, TailwindCSS |
| Wallet | MeshJS SDK (@meshsdk/core, @meshsdk/react) |
| AI | Google Vertex AI, Gemini 2.0 Flash |
| ML | BigQuery ML for predictions |
| Backend | Google Cloud Functions (Python) |
| Blockchain | Cardano Preview Testnet |
| Smart Contracts | Aiken Language |
| Deployment | Google Cloud Run, Cloud Build |
| API | Blockfrost for chain queries |

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- Google Cloud SDK
- Eternl Wallet (Chrome Extension)
- GCP Project with billing enabled

### 1. Clone & Install
```bash
# Extract the project
unzip cardano-life-agents-v2.zip
cd cardano-life-agents-v2

# Install frontend dependencies
cd frontend
npm install
```

### 2. Environment Setup
```bash
# Create .env.local in frontend/
NEXT_PUBLIC_BLOCKFROST_KEY=previewXlD9QbEVxbzTHiAblJGz0q9Oz5m1bMlX
NEXT_PUBLIC_NETWORK=preview
VERTEX_AI_URL=https://asia-south1-YOUR_PROJECT.cloudfunctions.net/vertex-ai-agent
BQ_ML_URL=https://asia-south1-YOUR_PROJECT.cloudfunctions.net/bq-ml-predict
```

### 3. Run Locally
```bash
npm run dev
# Open http://localhost:3000
```

### 4. Deploy to GCP
```bash
cd ..
gcloud builds submit --config=cloudbuild.yaml
```

---

## 📁 Project Structure

```
cardano-life-agents-v2/
├── frontend/                 # Next.js application
│   ├── pages/
│   │   ├── index.tsx        # Home page with wallet connection
│   │   ├── dashboard.tsx    # Main dashboard with 7 tabs
│   │   ├── _app.tsx         # MeshProvider wrapper
│   │   └── api/
│   │       ├── agent-query.ts    # AI query endpoint
│   │       ├── agent-create.ts   # Agent creation
│   │       └── agent-payment.ts  # Payment processing
│   ├── styles/
│   │   └── globals.css      # Tailwind + custom styles
│   ├── package.json
│   ├── Dockerfile
│   └── next.config.js
│
├── functions/               # Google Cloud Functions
│   ├── vertex-ai-agent/     # Gemini 2.0 AI service
│   │   ├── main.py
│   │   └── requirements.txt
│   ├── bq-ml-predict/       # BigQuery ML predictions
│   │   ├── main.py
│   │   └── requirements.txt
│   └── agent-orchestrator/  # Multi-agent coordination
│       ├── main.py
│       └── requirements.txt
│
├── contracts/               # Aiken smart contracts
│   ├── validators/
│   │   └── agent_registry.ak
│   └── aiken.toml
│
├── bigquery/               # ML schema
│   └── create_tables.sql
│
├── cloudbuild.yaml         # CI/CD configuration
├── knowledge.txt           # RAG knowledge base
└── README.md
```

---

## 🖥️ Frontend Development

### Key Files Explained

#### `pages/index.tsx` - Wallet Connection
```typescript
// Direct Eternl connection (bypasses Mesh modal)
const connectEternl = async () => {
  const cardano = (window as any).cardano;
  const api = await cardano.eternl.enable();
  
  // Get wallet info
  const wallet = await BrowserWallet.enable('eternl');
  const address = await wallet.getChangeAddress();
  const balance = await wallet.getLovelace();
  
  // Store in session for dashboard
  sessionStorage.setItem('walletAddress', address);
  sessionStorage.setItem('walletBalance', balance);
};
```

#### `pages/dashboard.tsx` - Main Dashboard
```typescript
// 7 Tabs: chat, help, config, masumi, defi, dao, builder
const tabs = [
  { id: 'chat', icon: '💬', label: 'AI Chat' },
  { id: 'help', icon: '📚', label: 'Help' },
  { id: 'config', icon: '⚙️', label: 'Config' },
  { id: 'masumi', icon: '🌐', label: 'Masumi' },
  { id: 'defi', icon: '💰', label: 'DeFi' },
  { id: 'dao', icon: '🗳️', label: 'DAO' },
  { id: 'builder', icon: '🔧', label: 'Builder' },
];
```

#### `pages/api/agent-query.ts` - AI Backend
```typescript
// Handles both chat and help modes
const response = await fetch(VERTEX_AI_URL, {
  method: 'POST',
  body: JSON.stringify({
    query,
    walletAddress,
    intent,
    context: { balance },
    mode: isHelpMode ? 'help' : 'chat'
  })
});
```

### Adding New Features

#### Add a New Dashboard Tab
```typescript
// 1. Add to tabs array
{ id: 'newtab', icon: '🆕', label: 'New Tab' }

// 2. Add tab content
{activeTab === 'newtab' && (
  <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
    <h2>Your New Tab Content</h2>
  </div>
)}
```

#### Add New API Endpoint
```typescript
// pages/api/new-endpoint.ts
export default async function handler(req, res) {
  const { data } = req.body;
  // Process data
  return res.status(200).json({ result: 'success' });
}
```

---

## 🤖 AI Integration

### Vertex AI Agent (Gemini 2.0)

```python
# functions/vertex-ai-agent/main.py

import vertexai
from vertexai.generative_models import GenerativeModel

# Initialize
vertexai.init(project="YOUR_PROJECT", location="asia-south1")
model = GenerativeModel("gemini-2.0-flash-exp")

# RAG Knowledge Base (embedded)
CARDANO_KNOWLEDGE = """
WORKSHOP 1 - CARDANO BASICS:
- eUTxO model for true parallelism
- Ouroboros PoS consensus
...
"""

def generate_response(query, mode, context):
    if mode == 'help':
        prompt = f"""You are a Cardano Development Helper.
        Use this knowledge base: {CARDANO_KNOWLEDGE}
        Question: {query}"""
    else:
        prompt = f"""You are a Cardano Life Agent.
        User wallet: {context.get('walletAddress')}
        Balance: {context.get('balance')} ADA
        Query: {query}"""
    
    response = model.generate_content(prompt)
    return response.text
```

### BigQuery ML Predictions

```python
# functions/bq-ml-predict/main.py

from google.cloud import bigquery

def predict_action(context, wallet_address):
    client = bigquery.Client()
    query = f"""
    SELECT * FROM ML.PREDICT(
      MODEL `project.dataset.action_model`,
      (SELECT '{context}' as context, '{wallet_address}' as wallet)
    )
    """
    return client.query(query).result()
```

---

## 👛 Wallet Connection

### MeshJS Integration

```typescript
// _app.tsx - Provider setup
import { MeshProvider } from '@meshsdk/react';

export default function App({ Component, pageProps }) {
  return (
    <MeshProvider>
      <Component {...pageProps} />
    </MeshProvider>
  );
}
```

### Using Wallet Hook
```typescript
import { useWallet } from '@meshsdk/react';

function MyComponent() {
  const { wallet, connected, name } = useWallet();
  
  if (connected) {
    const address = await wallet.getChangeAddress();
    const utxos = await wallet.getUtxos();
    const balance = await wallet.getLovelace();
  }
}
```

### Transaction Building
```typescript
import { Transaction } from '@meshsdk/core';

const tx = new Transaction({ initiator: wallet })
  .sendLovelace(recipientAddress, '5000000')
  .setMetadata(674, { msg: 'Cardano Life Agent Payment' });

const unsignedTx = await tx.build();
const signedTx = await wallet.signTx(unsignedTx);
const txHash = await wallet.submitTx(signedTx);
```

---

## 📜 Smart Contracts (Aiken)

### Agent Registry Contract

```rust
// contracts/validators/agent_registry.ak

use aiken/hash.{Blake2b_224, Hash}
use aiken/transaction.{ScriptContext, Spend}

type AgentDatum {
  owner: Hash<Blake2b_224, VerificationKey>,
  name: ByteArray,
  did: ByteArray,
  reputation: Int,
  services: List<Service>,
}

type Service {
  name: ByteArray,
  price: Int,
  active: Bool,
}

validator agent_registry {
  fn spend(datum: AgentDatum, redeemer: AgentAction, ctx: ScriptContext) -> Bool {
    when redeemer is {
      Register -> verify_registration(datum, ctx)
      UpdateReputation { delta } -> verify_reputation_update(datum, delta, ctx)
      DelistService { index } -> verify_service_delist(datum, index, ctx)
    }
  }
}
```

### Build & Deploy Contract
```bash
cd contracts
aiken check
aiken build
aiken address --testnet
```

---

## 🚀 Deployment Guide

### Google Cloud Setup

```bash
# 1. Authenticate
gcloud auth login
gcloud config set project YOUR_PROJECT_ID

# 2. Enable required APIs
gcloud services enable \
  cloudfunctions.googleapis.com \
  cloudbuild.googleapis.com \
  run.googleapis.com \
  aiplatform.googleapis.com \
  bigquery.googleapis.com

# 3. Deploy everything
gcloud builds submit --config=cloudbuild.yaml
```

### cloudbuild.yaml Explained
```yaml
steps:
  # Deploy Cloud Functions
  - name: 'gcr.io/google.com/cloudsdktool/cloud-sdk'
    args: ['gcloud', 'functions', 'deploy', 'vertex-ai-agent', ...]
  
  # Build Docker image
  - name: 'gcr.io/cloud-builders/docker'
    args: ['build', '-t', 'gcr.io/$PROJECT_ID/cardano-life-agents', './frontend']
  
  # Deploy to Cloud Run
  - name: 'gcr.io/google.com/cloudsdktool/cloud-sdk'
    args: ['gcloud', 'run', 'deploy', 'cardano-life-agents', ...]
```

---

## 📖 API Reference

### POST /api/agent-query
```json
Request:
{
  "query": "What DeFi protocols are on Cardano?",
  "walletAddress": "addr_test1...",
  "intent": "defi",
  "context": { "balance": "10000" },
  "mode": "chat"
}

Response:
{
  "response": "Cardano has several DeFi protocols...",
  "intent": "defi",
  "mode": "chat",
  "predictions": {...},
  "timestamp": "2025-11-26T..."
}
```

### POST /api/agent-create
```json
Request:
{
  "name": "MyAgent",
  "personality": "helpful",
  "expertise": ["defi", "nft"]
}

Response:
{
  "agentId": "agent_123",
  "did": "did:masumi:0x...",
  "status": "created"
}
```

---

## 🔧 Troubleshooting

### Wallet Connection Issues

| Problem | Solution |
|---------|----------|
| "No dApp account set" | Enable dApp mode in Eternl settings |
| Extension shows `false` | Import wallet to Chrome extension |
| Connection rejected | Click Approve in Eternl popup |
| `window.cardano` undefined | Install/enable Eternl extension |

### Deployment Issues

| Problem | Solution |
|---------|----------|
| Build fails | Check GCP quotas and billing |
| Function timeout | Increase timeout in cloudbuild.yaml |
| CORS errors | Add domain to Cloud Run settings |
| AI not responding | Check Vertex AI API is enabled |

### Debug Commands
```bash
# Check deployed services
gcloud run services list
gcloud functions list

# View logs
gcloud run logs read cardano-life-agents
gcloud functions logs read vertex-ai-agent

# Test locally
cd frontend && npm run dev
```

---

## 🏆 Hackathon Tips

1. **Demo Flow**: Home → Connect Wallet → Dashboard → Show all 7 tabs
2. **Key Features to Highlight**:
   - Gemini 2.0 AI integration
   - RAG knowledge base with workshop content
   - Masumi Network monetization
   - Real DeFi protocol data
3. **If Wallet Fails**: Use Demo Mode - all features work!
4. **Judging Criteria**: Innovation, Utility, Technical Implementation, UX

---

## 📚 Resources

- [Aiken Language](https://aiken-lang.org)
- [MeshJS SDK](https://meshjs.dev)
- [Cardano Docs](https://docs.cardano.org)
- [Masumi Network](https://masumi.network)
- [Vertex AI](https://cloud.google.com/vertex-ai)
- [Blockfrost API](https://blockfrost.io)

---

## 👥 Team: Agentic Architects

Built for **Cardano Hackathon Asia 2025**
Track 2: AI Agents on Cardano
Grand Finale: November 29-30, 2025, Bengaluru

---

*Good luck with your development! 🚀*
