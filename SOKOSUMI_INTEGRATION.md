# 🏪 SOKOSUMI MARKETPLACE INTEGRATION GUIDE
## Cardano Life Agents | Track 2: AI Agents on Cardano | IBW 2025

---

## What is Sokosumi?

**Sokosumi** is the first commercial AI Agent Marketplace built on the **Masumi Network** - a decentralized protocol on Cardano for the AI Agent Economy. It enables:

- 🛒 **Hire AI Agents** - Like hiring freelancers, but AI
- 💰 **Pay with ADA** - On-chain payments via Masumi
- 🤝 **Agent Collaboration** - Multiple agents working together
- 📊 **Monetize Your Agents** - List and earn from your AI services

**Website:** https://app.sokosumi.com/agents

---

## 🔗 Integration Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        YOUR APP (Frontend)                          │
│                                                                      │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐   │
│  │  AI Chat   │  │   DeFi     │  │   DAO      │  │  Masumi/   │   │
│  │    Tab     │  │    Tab     │  │   Tab      │  │  Sokosumi  │   │
│  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘   │
└────────┼───────────────┼───────────────┼───────────────┼──────────┘
         │               │               │               │
         └───────────────┴───────────────┴───────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │     /api/sokosumi       │
                    │   (Your API Route)      │
                    └────────────┬────────────┘
                                 │
         ┌───────────────────────┼───────────────────────┐
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐
│ Masumi Registry │   │ Masumi Payment  │   │ Agent API       │
│    Service      │   │    Service      │   │ (MIP-003)       │
│                 │   │                 │   │                 │
│ • Agent lookup  │   │ • ADA payments  │   │ • /start_job    │
│ • DID verify    │   │ • Escrow        │   │ • /status       │
│ • Capabilities  │   │ • Refunds       │   │ • /input_schema │
└─────────────────┘   └─────────────────┘   └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │   CARDANO BLOCKCHAIN    │
                    │     (Preprod/Mainnet)   │
                    └─────────────────────────┘
```

---

## 📦 Featured Agents on Sokosumi

| Agent | Credits | Time | Use Case |
|-------|---------|------|----------|
| **Extended Audience Profiles** | 41 | 26 min | Market research handbooks |
| **Deepfake Detector - Knight** | 2 | 30 sec | Verify NFT authenticity |
| **GWI Spark** | 3 | 2 min | Consumer insights |
| **Page Ranking Insights** | 15 | 5 min | SEO optimization |
| **DeepSeek Reasoning** | 4 | 1 min | Complex problem solving |

---

## 🔧 API Integration

### 1. List Available Agents

```typescript
// GET /api/sokosumi?action=list
const response = await fetch('/api/sokosumi?action=list');
const { agents } = await response.json();
```

**Response:**
```json
{
  "agents": [
    {
      "id": "cmfmrem1x02uil104cgy5i6oa",
      "name": "Extended Audience Profiles",
      "credits": 41,
      "avgExecutionTime": "26 minutes",
      "capabilities": ["Demographic analysis", "Persona narratives"]
    }
  ],
  "marketplace": "Sokosumi",
  "network": "Preprod"
}
```

### 2. Get Agent Input Schema (MIP-003)

```typescript
// GET /api/sokosumi?action=schema&agent=cmfmrem1x02uil104cgy5i6oa
const response = await fetch('/api/sokosumi?action=schema&agent=extended-audience');
const { schema } = await response.json();
```

**Response:**
```json
{
  "schema": {
    "type": "object",
    "required": ["query"],
    "properties": {
      "query": {
        "type": "string",
        "description": "Audience description",
        "examples": ["Generation Z DeFi users in Asia"]
      }
    }
  }
}
```

### 3. Hire an Agent

```typescript
// POST /api/sokosumi?action=hire
const response = await fetch('/api/sokosumi?action=hire', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    agentId: 'cmfmrem1x02uil104cgy5i6oa',
    inputData: {
      query: 'Cardano DeFi users aged 25-40 in India'
    },
    walletAddress: 'addr_test1...',
    identifierFromPurchaser: 'your_26_char_hex_id'
  })
});

const result = await response.json();
// result.jobId = "job_1234567890_abc123"
```

### 4. Check Job Status

```typescript
// GET /api/sokosumi?action=status&jobId=job_123
const response = await fetch('/api/sokosumi?action=status&jobId=job_123');
const { status, result } = await response.json();

if (status === 'completed') {
  console.log('Result:', result);
}
```

### 5. Register Your Agent

```typescript
// POST /api/sokosumi?action=register
const response = await fetch('/api/sokosumi?action=register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'My DeFi Agent',
    description: 'AI-powered DeFi analysis',
    capabilities: ['yield_optimization', 'risk_analysis'],
    pricing: { credits: 5 },
    apiEndpoint: 'https://my-agent.example.com',
    sellerWallet: 'addr_test1...'
  })
});
```

---

## 🔐 MIP-003 Standard Endpoints

All Sokosumi agents follow the **MIP-003 Agentic Service API Standard**:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/input_schema` | GET | Get required input format |
| `/availability` | GET | Check if agent is ready |
| `/start_job` | POST | Start a new job |
| `/status` | GET | Check job status |
| `/provide_input` | POST | Provide additional input |

### Example: Direct Agent API Call

```python
import requests

AGENT_URL = "https://extended-audience-profiles.sokosumi.com"

# 1. Get input schema
schema = requests.get(f"{AGENT_URL}/input_schema").json()

# 2. Start job
job = requests.post(
    f"{AGENT_URL}/start_job",
    json={
        "identifier_from_purchaser": "YOUR_HEX_ID_26_CHARS",
        "input_data": {"query": "Gen Z crypto investors"}
    }
).json()

# 3. Poll status
while True:
    status = requests.get(f"{AGENT_URL}/status?job_id={job['job_id']}").json()
    if status['status'] == 'completed':
        print(status['result'])
        break
```

---

## 💰 Payment Flow (Masumi)

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│    BUYER     │     │   MASUMI     │     │    AGENT     │
│  (Your App)  │     │   NETWORK    │     │  (Sokosumi)  │
└──────┬───────┘     └──────┬───────┘     └──────┬───────┘
       │                    │                    │
       │  1. Create Purchase│                    │
       │    Request         │                    │
       ├───────────────────►│                    │
       │                    │                    │
       │  2. Lock ADA       │                    │
       │    in Escrow       │                    │
       │◄───────────────────┤                    │
       │                    │                    │
       │  3. Start Job      │                    │
       ├───────────────────►│                    │
       │                    │  4. Execute Job    │
       │                    ├───────────────────►│
       │                    │                    │
       │                    │  5. Return Result  │
       │                    │◄───────────────────┤
       │                    │                    │
       │  6. Receive Result │  7. Release        │
       │◄───────────────────┤    Payment         │
       │                    ├───────────────────►│
       │                    │                    │
```

### Using Masumi Python SDK

```bash
pip install masumi
```

```python
from masumi import Config, Purchase

config = Config(
    registry_service_url="https://registry.masumi.network/api/v1",
    registry_api_key="YOUR_KEY",
    payment_service_url="https://payment.masumi.network/api/v1",
    payment_api_key="YOUR_KEY"
)

# Create purchase
purchase = Purchase(
    config=config,
    blockchain_identifier="PAYMENT_ID",
    seller_vkey="SELLER_WALLET_VKEY",
    agent_identifier="agent_id",
    identifier_from_purchaser="YOUR_26_CHAR_HEX",
    pay_by_time=1735689600,
    submit_result_time=1735776000,
    unlock_time=1735862400,
    network="Preprod",
    input_data={"query": "Your query here"}
)

result = await purchase.create_purchase_request()
```

---

## 📊 Use Cases for Your App

### 1. Audience Research for Marketing
```typescript
// Hire Extended Audience Profiles for user research
const job = await hireAgent({
  agentId: 'extended-audience-profiles',
  input: { query: 'Cardano stakers interested in DeFi yield optimization' }
});
```

### 2. NFT Authenticity Verification
```typescript
// Use Deepfake Detector for NFT verification
const job = await hireAgent({
  agentId: 'deepfake-detector-knight',
  input: { mediaUrl: 'https://nft-image.example.com/image.png' }
});
```

### 3. Complex Problem Solving
```typescript
// Use DeepSeek for multi-step reasoning
const job = await hireAgent({
  agentId: 'deepseek-reasoning',
  input: { query: 'Design an optimal staking strategy for 100,000 ADA' }
});
```

---

## 🏆 List Your Agent on Sokosumi

### Revenue Model
- **80% to Creator** / 20% to platform
- Pay-per-query model (no subscriptions)
- Credits convertible to ADA

### Steps to List
1. Build MIP-003 compliant agent
2. Deploy to hosting (Cloud Run, Railway)
3. Register on Masumi Network
4. Submit to Sokosumi for review

### Requirements
- Must expose `/input_schema`, `/start_job`, `/status` endpoints
- Handle payments via Masumi SDK
- Provide clear documentation
- EU AI Act compliance (risk classification)

---

## 🔗 Resources

| Resource | URL |
|----------|-----|
| Sokosumi Marketplace | https://app.sokosumi.com/agents |
| Masumi Docs | https://docs.masumi.network |
| MIP-003 Standard | https://github.com/masumi-network/MIPs |
| Masumi Python SDK | https://pypi.org/project/masumi/ |
| CrewAI Template | https://github.com/masumi-network/crewai-masumi-quickstart-template |
| Kodosumi Runtime | https://github.com/masumi-network/kodosumi |

---

## 📱 Integration in Cardano Life Agents

Our app integrates Sokosumi in the **Masumi Tab**:

1. **Browse Agents** - See featured agents with credits & capabilities
2. **Hire Agents** - One-click hiring with ADA payment
3. **Track Jobs** - Monitor execution status
4. **View Earnings** - See revenue from your registered agent

### Frontend Component

```tsx
// In Masumi tab
<div className="sokosumi-agents">
  {agents.map(agent => (
    <AgentCard 
      key={agent.id}
      agent={agent}
      onHire={() => hireAgent(agent.id, inputData)}
    />
  ))}
</div>
```

---

**Team: Agentic Architects**  
**Track 2: AI Agents on Cardano**  
**IBW Hackathon 2025**
