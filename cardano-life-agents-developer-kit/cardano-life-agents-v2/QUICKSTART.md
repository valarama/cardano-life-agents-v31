# ⚡ Cardano Life Agents - Quick Start Guide

## 🎯 For Developers Who Want to Start FAST

---

## 1️⃣ Prerequisites (5 minutes)

```bash
# Check you have these installed
node --version    # Need v18+
npm --version     # Need v9+
gcloud --version  # Google Cloud SDK
```

**Don't have them?**
- Node.js: https://nodejs.org/
- GCloud: https://cloud.google.com/sdk/docs/install

---

## 2️⃣ Get the Code Running (2 minutes)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create environment file
echo "NEXT_PUBLIC_BLOCKFROST_KEY=previewXlD9QbEVxbzTHiAblJGz0q9Oz5m1bMlX" > .env.local
echo "NEXT_PUBLIC_NETWORK=preview" >> .env.local

# Start development server
npm run dev
```

**Open http://localhost:3000** 🎉

---

## 3️⃣ Project Layout (Know Where Everything Is)

```
📁 cardano-life-agents-v2/
│
├── 📁 frontend/           ← MAIN APP CODE
│   ├── pages/
│   │   ├── index.tsx      ← Home page (wallet connection)
│   │   ├── dashboard.tsx  ← Main dashboard (7 tabs)
│   │   └── api/           ← Backend API routes
│   └── styles/            ← CSS styling
│
├── 📁 functions/          ← CLOUD FUNCTIONS (AI)
│   ├── vertex-ai-agent/   ← Gemini 2.0 AI
│   ├── bq-ml-predict/     ← ML predictions
│   └── agent-orchestrator/ ← Multi-agent
│
├── 📁 contracts/          ← SMART CONTRACTS
│   └── validators/        ← Aiken code
│
└── 📁 bigquery/           ← DATABASE SCHEMA
```

---

## 4️⃣ Make Your First Change (5 minutes)

### Change the App Title
```typescript
// frontend/pages/dashboard.tsx - Line 1
// Find: <title>Cardano Life Agents</title>
// Change to: <title>My Cardano App</title>
```

### Add a New DeFi Protocol
```typescript
// frontend/pages/dashboard.tsx
// Find the defiProtocols array and add:
{
  name: 'YourProtocol',
  type: 'DEX',
  tvl: '$10M',
  apy: '20%',
  risk: 'Medium'
}
```

### Change AI Personality
```typescript
// frontend/pages/api/agent-query.ts
// Find the system prompt and modify:
"You are a friendly Cardano expert who loves helping developers!"
```

---

## 5️⃣ Deploy Your Changes (10 minutes)

### Option A: Quick Deploy (Cloud Run)
```bash
# From project root
gcloud builds submit --config=cloudbuild.yaml
```

### Option B: Deploy Just Frontend
```bash
cd frontend
npm run build
gcloud run deploy my-cardano-app \
  --source . \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated
```

---

## 6️⃣ Common Tasks

### Add New Dashboard Tab
```typescript
// 1. Add to tabs array in dashboard.tsx
{ id: 'mytab', icon: '🆕', label: 'My Tab' }

// 2. Add tab content
{activeTab === 'mytab' && (
  <div className="bg-gray-800 rounded-xl p-6">
    <h2>My New Feature</h2>
  </div>
)}
```

### Connect to Wallet
```typescript
import { useWallet } from '@meshsdk/react';

const { wallet, connected } = useWallet();
if (connected) {
  const address = await wallet.getChangeAddress();
  const balance = await wallet.getLovelace();
}
```

### Send ADA Transaction
```typescript
import { Transaction } from '@meshsdk/core';

const tx = new Transaction({ initiator: wallet })
  .sendLovelace('addr_test1...', '5000000'); // 5 ADA

const signedTx = await wallet.signTx(await tx.build());
const txHash = await wallet.submitTx(signedTx);
```

### Call AI API
```typescript
const response = await fetch('/api/agent-query', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: 'Your question here',
    mode: 'chat'
  })
});
const data = await response.json();
console.log(data.response);
```

---

## 7️⃣ Troubleshooting

| Problem | Solution |
|---------|----------|
| `npm install` fails | Delete `node_modules` and `package-lock.json`, retry |
| Port 3000 in use | `npm run dev -- -p 3001` |
| Wallet won't connect | Install Eternl Chrome extension |
| GCloud permission denied | Run `gcloud auth login` |
| Build timeout | Increase memory: `--memory 2Gi` |

---

## 8️⃣ Useful Commands

```bash
# Development
npm run dev          # Start local server
npm run build        # Build for production
npm run lint         # Check code quality

# GCloud
gcloud run services list           # See deployed services
gcloud run logs read SERVICE_NAME  # View logs
gcloud functions list              # See cloud functions

# Aiken (Smart Contracts)
cd contracts
aiken check          # Validate contracts
aiken build          # Compile contracts
aiken docs           # Generate documentation
```

---

## 🎯 Next Steps

1. ✅ Get code running locally
2. ✅ Make a small change
3. ✅ Deploy your version
4. 📚 Read `DEVELOPER_WALKTHROUGH.md` for deep details
5. 🚀 Build something amazing!

---

**Questions?** Check the full walkthrough or ask in the hackathon Discord!

*Built by Agentic Architects for Cardano Hackathon Asia 2025* 🏆
