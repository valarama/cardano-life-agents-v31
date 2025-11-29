# Cardano Life Agents v2.0

## AI-Powered Digital Companions on Cardano

**Cardano Hackathon Asia 2025 - IBW Edition**  
**Track 2: AI Agents on Cardano**  
**Team: Agentic Architects**

---

## 🎯 Overview

Cardano Life Agents is a comprehensive AI companion platform built on Cardano blockchain, powered by Masumi Network for agent monetization and collaboration.

### Key Features

- 🤖 **AI Companion** - Self-learning agents using Vertex AI (Gemini)
- 🗳️ **DAO Governance** - Proposal analysis and vote delegation
- 💰 **DeFi Planning** - Yield optimization and portfolio management
- 📊 **Market Insights** - Real-time analysis and predictions
- 🔧 **dApp Builder** - Visual builder with code generation
- 🌐 **Masumi Network** - Agent monetization and collaboration

---

## 🏗️ Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Frontend  │────▶│  Cloud Run  │────▶│   Eternl    │
│  (Next.js)  │     │   (GCP)     │     │   Wallet    │
└─────────────┘     └─────────────┘     └─────────────┘
       │                   │
       ▼                   ▼
┌─────────────┐     ┌─────────────┐
│   Vertex AI │     │  BigQuery   │
│   (Gemini)  │     │     ML      │
└─────────────┘     └─────────────┘
       │                   │
       ▼                   ▼
┌─────────────────────────────────┐
│        Cardano Network          │
│   (Plutus Smart Contracts)      │
└─────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- Google Cloud SDK installed
- Node.js 18+
- Eternl Wallet (browser extension)

### Deploy

```bash
# Clone and enter project
cd cardano-life-agents-v2

# Deploy to GCP
gcloud builds submit --config=cloudbuild.yaml

# Make services public
gcloud run services add-iam-policy-binding cardano-life-agents \
  --region=asia-south1 --member="allUsers" --role="roles/run.invoker"

gcloud functions add-invoker-policy-binding agent-orchestrator \
  --region=asia-south1 --member="allUsers"

gcloud functions add-invoker-policy-binding vertex-ai-agent \
  --region=asia-south1 --member="allUsers"

gcloud functions add-invoker-policy-binding bq-ml-predict \
  --region=asia-south1 --member="allUsers"
```

---

## 📁 Project Structure

```
cardano-life-agents-v2/
├── frontend/                 # Next.js application
│   ├── pages/
│   │   ├── index.tsx        # Landing page
│   │   ├── dashboard.tsx    # Main dashboard (ALL features)
│   │   ├── _app.tsx         # MeshProvider wrapper
│   │   └── api/
│   │       ├── agent-query.ts    # AI queries
│   │       ├── agent-create.ts   # Agent creation
│   │       └── agent-payment.ts  # Payment handling
│   ├── styles/globals.css
│   └── package.json
├── functions/                # Cloud Functions
│   ├── vertex-ai-agent/     # Gemini AI
│   ├── agent-orchestrator/  # Agent management
│   └── bq-ml-predict/       # ML predictions
├── bigquery/                 # BigQuery schemas
├── contracts/                # Aiken smart contracts
└── cloudbuild.yaml          # Deployment config
```

---

## 🎮 Dashboard Features

### 1. AI Chat
- Real-time AI conversations
- Context-aware responses
- Cardano-specific knowledge

### 2. Agent Configuration
- Name and personality settings
- Learning rate adjustment
- Privacy level control
- Service toggles

### 3. Masumi Network
- Agent registration
- DID (Decentralized Identity)
- Earnings tracking
- Reputation system

### 4. DeFi Integrations
- Minswap, SundaeSwap, Liqwid, Indigo
- Portfolio analysis
- Yield optimization

### 5. DAO Governance
- Proposal analysis
- Vote delegation
- Stake key integration

### 6. dApp Builder
- Visual component builder
- Auto code generation
- Export functionality

---

## 💳 Services & Pricing

| Service | Price | Description |
|---------|-------|-------------|
| DAO Vote Delegation | 2 ADA | Analyze proposals, delegate votes |
| Financial Planning | 1 ADA | DeFi strategy optimization |
| Market Insights | 1.5 ADA | Multi-agent analysis |
| dApp Generation | 2 ADA | Custom code generation |

---

## 🔧 Tech Stack

- **Frontend**: Next.js 14, TypeScript, TailwindCSS
- **Wallet**: Mesh.js (@meshsdk/core, @meshsdk/react)
- **AI**: Vertex AI (Gemini 1.5 Flash)
- **Analytics**: BigQuery ML
- **Blockchain**: Cardano (Preview Testnet)
- **Smart Contracts**: Aiken/Plutus
- **Deployment**: GCP Cloud Run, Cloud Functions

---

## 🌐 Network Configuration

- **Network**: Cardano Preview Testnet
- **Blockfrost API**: previewXlD9QbEVxbzTHiAblJGz0q9Oz5m1bMlX
- **Masumi Wallet**: addr_test1qzkyc6s9xarr...k8f59u
- **GCP Project**: chennai-geniai
- **Region**: asia-south1

---

## 📊 Judging Criteria Alignment

### Innovation
- User-owned AI agents (vs centralized assistants)
- On-chain agent registry
- Masumi Network monetization

### Feasibility
- Complete working prototype
- Testnet deployment ready
- Real wallet integration

### Cardano Integration
- CIP-30 wallet connection
- Plutus smart contracts
- Native ADA payments

### Impact
- Empowers users with ethical AI ownership
- Privacy-preserving design
- Reduces data monopoly

---

## 👥 Team: Agentic Architects

**Leader**: Ramamurthy Valavandan  
**Contact**: chennaigenai@gmail.com

---

## 📜 License

MIT License - Cardano Hackathon Asia 2025
"# cardano-life-agents-v31" 
