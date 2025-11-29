# 🏗️ CARDANO LIFE AGENTS - COMPLETE ARCHITECTURE
## Track 2: AI Agents on Cardano | IBW 2025 | Team: Agentic Architects

---

# 📊 SYSTEM ARCHITECTURE OVERVIEW

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              USER INTERFACE LAYER                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐           │
│  │   Eternl    │  │    Lace     │  │    Nami     │  │   Browser   │           │
│  │   Wallet    │  │   Wallet    │  │   Wallet    │  │   (Demo)    │           │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘           │
└─────────┼────────────────┼────────────────┼────────────────┼───────────────────┘
          └────────────────┴────────────────┴────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           FRONTEND LAYER (Cloud Run)                            │
│                                                                                  │
│  ┌────────────────────────────────────────────────────────────────────────┐    │
│  │                     Next.js + React + MeshJS                            │    │
│  │                  cardano-life-agents-v3 (asia-south1)                   │    │
│  ├────────────────────────────────────────────────────────────────────────┤    │
│  │                                                                          │    │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐    │    │
│  │  │  Chat  │ │  DeFi  │ │  DAO   │ │Builder │ │ Masumi │ │Analytics│    │    │
│  │  │  Tab   │ │  Tab   │ │  Tab   │ │  Tab   │ │  Tab   │ │  Tab   │    │    │
│  │  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘    │    │
│  │                                                                          │    │
│  │  API Routes:                                                             │    │
│  │  • /api/agent-query    → Vertex AI Function                             │    │
│  │  • /api/blockfrost     → Blockfrost API                                 │    │
│  │  • /api/defi-data      → DeFiLlama API                                  │    │
│  │  • /api/masumi         → Masumi Network                                 │    │
│  │  • /api/analytics      → BigQuery Analytics                             │    │
│  │  • /api/dialogflow     → CCAI Support                                   │    │
│  └────────────────────────────────────────────────────────────────────────┘    │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
┌───────────────────────┐ ┌───────────────────────┐ ┌───────────────────────┐
│   VERTEX AI AGENT     │ │  DIALOGFLOW WEBHOOK   │ │   ANALYTICS LOGGER    │
│   (Cloud Function)    │ │   (Cloud Function)    │ │   (Cloud Function)    │
│                       │ │                       │ │                       │
│ • Gemini 2.0 Flash    │ │ • CCAI Integration    │ │ • Log to BigQuery     │
│ • RAG Knowledge       │ │ • Intent Detection    │ │ • Track usage         │
│ • Code Generation     │ │ • Customer Support    │ │ • Performance         │
│ • DeFi Analysis       │ │ • Escalation          │ │                       │
│                       │ │                       │ │                       │
│ asia-south1           │ │ asia-south1           │ │ asia-south1           │
└───────────┬───────────┘ └───────────┬───────────┘ └───────────┬───────────┘
            │                         │                         │
            │                         │                         │
            ▼                         ▼                         ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              GCP AI/ML LAYER                                    │
│                                                                                  │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐     │
│  │    Vertex AI        │  │    Dialogflow CX    │  │     BigQuery        │     │
│  │   (us-central1)     │  │    (asia-south1)    │  │   (asia-south1)     │     │
│  │                     │  │                     │  │                     │     │
│  │ • Gemini 2.0 Flash  │  │ • Intents           │  │ • agent_interactions│     │
│  │ • Text Generation   │  │ • Entities          │  │ • defi_analytics    │     │
│  │ • Code Completion   │  │ • Fulfillment       │  │ • dao_governance    │     │
│  │                     │  │ • Conversations     │  │ • code_generation   │     │
│  │                     │  │                     │  │ • support_convos    │     │
│  └─────────────────────┘  └─────────────────────┘  └─────────────────────┘     │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
                    ▼               ▼               ▼
┌───────────────────────┐ ┌───────────────────────┐ ┌───────────────────────┐
│    BLOCKFROST API     │ │    DEFILLAMA API      │ │    MASUMI NETWORK     │
│                       │ │                       │ │                       │
│ • Wallet balances     │ │ • TVL data            │ │ • Agent registry      │
│ • Transaction history │ │ • Protocol yields     │ │ • Payment processing  │
│ • UTXO management     │ │ • Pool information    │ │ • Agent collaboration │
│ • Asset metadata      │ │ • Historical data     │ │ • DID management      │
│                       │ │                       │ │                       │
│ Preview Testnet       │ │ Public API            │ │ Cardano Preprod       │
└───────────────────────┘ └───────────────────────┘ └───────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           CARDANO BLOCKCHAIN LAYER                              │
│                                                                                  │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                        Preview Testnet                                   │   │
│  │                                                                          │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │   │
│  │  │   eUTxO     │  │   Plutus    │  │   Native    │  │   Voltaire  │    │   │
│  │  │   Model     │  │  Contracts  │  │   Assets    │  │ Governance  │    │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘    │   │
│  │                                                                          │   │
│  │  Smart Contract: agent_registry.ak (Aiken)                              │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

# 🔄 DATA FLOW DIAGRAMS

## 1. AI Chat Query Flow

```
User → Frontend → /api/agent-query → Vertex AI Function → Gemini 2.0
                                           │
                                           ▼
                                    BigQuery (Log)
                                           │
                                           ▼
                                    Response → User
```

## 2. DeFi Analysis Flow

```
User → DeFi Tab → /api/defi-data → DeFiLlama API
           │                            │
           │                            ▼
           │                      TVL, APY Data
           │                            │
           └──→ /api/agent-query → Vertex AI
                                       │
                                       ▼
                              AI Analysis + Data
                                       │
                                       ▼
                              BigQuery (Log)
```

## 3. Customer Support (CCAI) Flow

```
User → Chat Widget → Dialogflow CX → Intent Detection
                          │
                          ▼
                    dialogflow-webhook
                          │
           ┌──────────────┼──────────────┐
           │              │              │
           ▼              ▼              ▼
      Handle Intent   Escalate      Log to BQ
           │          to Human          │
           ▼              │              ▼
      Response        Support Team   Analytics
```

## 4. BigQuery Analytics Flow

```
All Interactions → log-interaction Function → BigQuery Tables
                                                    │
                              ┌──────────────────────┼──────────────────────┐
                              │                      │                      │
                              ▼                      ▼                      ▼
                    agent_interactions      defi_analytics       support_conversations
                              │                      │                      │
                              └──────────────────────┼──────────────────────┘
                                                     │
                                                     ▼
                                              BigQuery Views
                                                     │
                              ┌──────────────────────┼──────────────────────┐
                              │                      │                      │
                              ▼                      ▼                      ▼
                       daily_usage_stats    intent_analytics      support_metrics
                                                     │
                                                     ▼
                                            Analytics Dashboard
```

---

# 📦 COMPONENT SPECIFICATIONS

## Cloud Functions

| Function | Purpose | Memory | Timeout | Entry Point |
|----------|---------|--------|---------|-------------|
| `vertex-ai-agent` | Core AI engine (Gemini) | 1GB | 120s | `generate` |
| `dialogflow-webhook` | CCAI fulfillment | 512MB | 60s | `dialogflow_webhook` |
| `log-interaction` | BigQuery logging | 256MB | 30s | `log_interaction` |

## BigQuery Tables

| Table | Purpose | Key Columns |
|-------|---------|-------------|
| `agent_interactions` | All AI queries | query, response, intent, cost |
| `defi_analytics` | DeFi analysis logs | protocol, tvl, apy, recommendation |
| `dao_governance` | Voting activity | proposal, vote, recommendation |
| `code_generation` | Contract generation | template, code, deployment_status |
| `support_conversations` | CCAI chats | intent, message, resolution |
| `masumi_agents` | Agent registry | agent_id, earnings, rating |
| `user_profiles` | User preferences | wallet, tier, preferences |

## BigQuery Views

| View | Purpose |
|------|---------|
| `daily_usage_stats` | Daily KPIs |
| `intent_analytics` | Intent distribution |
| `defi_protocol_stats` | Protocol popularity |
| `code_gen_stats` | Template usage |
| `support_metrics` | CSAT & resolution |

---

# 🚀 DEPLOYMENT COMMANDS

## Option 1: Complete Build (All Components)

```cmd
cd C:\Users\VRamamurthy\Downloads\cardano-life-agents-v2

gcloud builds submit --config=cloudbuild-complete.yaml --project=chennai-geniai
```

## Option 2: Individual Components

### Deploy Vertex AI Agent
```cmd
cd functions\vertex-ai-agent
gcloud functions deploy vertex-ai-agent --gen2 --runtime=python311 --region=asia-south1 --trigger-http --allow-unauthenticated --memory=1GB --timeout=120s --entry-point=generate --set-env-vars=PROJECT_ID=chennai-geniai,VERTEX_LOCATION=us-central1
```

### Deploy Dialogflow Webhook
```cmd
cd functions\dialogflow-webhook
gcloud functions deploy dialogflow-webhook --gen2 --runtime=python311 --region=asia-south1 --trigger-http --allow-unauthenticated --memory=512MB --timeout=60s --entry-point=dialogflow_webhook
```

### Deploy Analytics Logger
```cmd
cd functions\dialogflow-webhook
gcloud functions deploy log-interaction --gen2 --runtime=python311 --region=asia-south1 --trigger-http --allow-unauthenticated --memory=256MB --timeout=30s --entry-point=log_interaction
```

### Deploy Frontend
```cmd
cd frontend
gcloud run deploy cardano-life-agents-v3 --source=. --region=asia-south1 --allow-unauthenticated
```

## Option 3: Setup BigQuery Tables

```cmd
bq query --use_legacy_sql=false < bigquery/cardano_agents_schema.sql
```

---

# 📍 ENDPOINTS REFERENCE

| Component | URL |
|-----------|-----|
| **Frontend** | https://cardano-life-agents-v3-372848468363.asia-south1.run.app |
| **Dashboard** | https://cardano-life-agents-v3-372848468363.asia-south1.run.app/dashboard |
| **Vertex AI** | https://asia-south1-chennai-geniai.cloudfunctions.net/vertex-ai-agent |
| **Dialogflow Webhook** | https://asia-south1-chennai-geniai.cloudfunctions.net/dialogflow-webhook |
| **Analytics Logger** | https://asia-south1-chennai-geniai.cloudfunctions.net/log-interaction |

---

# 🏆 TRACK 2 REQUIREMENTS MAPPING

| Requirement | Component | Status |
|-------------|-----------|--------|
| AI Agent Development | Vertex AI + Gemini 2.0 | ✅ |
| Masumi Network Integration | Masumi API + Agent Registry | ✅ |
| Monetization | Pay-per-query via Masumi | ✅ |
| Multi-Agent Collaboration | Orchestrator Function | ✅ |
| Data Insights | BigQuery Analytics | ✅ |
| Customer Support | CCAI/Dialogflow | ✅ |
| Smart Contracts | Aiken agent_registry.ak | ✅ |
| On-Chain Actions | MeshJS + Blockfrost | ✅ |

---

**Team: Agentic Architects**  
**Event: Cardano Hackathon Asia 2025 - IBW Edition**  
**Version: hackathon-v29**
