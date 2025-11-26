# 🎯 CARDANO LIFE AGENTS - DEVELOPER CHEAT SHEET

```
╔══════════════════════════════════════════════════════════════════════════════╗
║                    CARDANO LIFE AGENTS - CHEAT SHEET                         ║
║                    Agentic Architects | Hackathon 2025                       ║
╚══════════════════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────────────────────┐
│ 🚀 START DEVELOPMENT                                                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   cd frontend && npm install && npm run dev                                  │
│                                                                              │
│   Open: http://localhost:3000                                                │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 📁 KEY FILES                                                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   pages/index.tsx       → Wallet connection page                             │
│   pages/dashboard.tsx   → Main dashboard (7 tabs)                            │
│   pages/api/*.ts        → Backend API endpoints                              │
│   functions/*/main.py   → Cloud Functions (AI)                               │
│   contracts/validators/ → Aiken smart contracts                              │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 👛 WALLET CODE                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   // Connect wallet                                                          │
│   import { useWallet } from '@meshsdk/react';                                │
│   const { wallet, connected } = useWallet();                                 │
│                                                                              │
│   // Get address & balance                                                   │
│   const address = await wallet.getChangeAddress();                           │
│   const lovelace = await wallet.getLovelace();                               │
│   const ada = parseInt(lovelace) / 1000000;                                  │
│                                                                              │
│   // Send transaction                                                        │
│   import { Transaction } from '@meshsdk/core';                               │
│   const tx = new Transaction({ initiator: wallet })                          │
│     .sendLovelace('addr_test1...', '5000000');                               │
│   const hash = await wallet.submitTx(await wallet.signTx(await tx.build())); │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 🤖 AI INTEGRATION                                                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   // Call AI endpoint                                                        │
│   const response = await fetch('/api/agent-query', {                         │
│     method: 'POST',                                                          │
│     headers: { 'Content-Type': 'application/json' },                         │
│     body: JSON.stringify({                                                   │
│       query: 'What is Cardano?',                                             │
│       mode: 'chat'  // or 'help' for RAG                                     │
│     })                                                                       │
│   });                                                                        │
│   const data = await response.json();                                        │
│   console.log(data.response);                                                │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 📊 ADD NEW TAB                                                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   // Step 1: Add to tabs array (dashboard.tsx)                               │
│   const tabs = [                                                             │
│     ...existing,                                                             │
│     { id: 'newtab', icon: '🆕', label: 'My Tab' }                            │
│   ];                                                                         │
│                                                                              │
│   // Step 2: Add content                                                     │
│   {activeTab === 'newtab' && (                                               │
│     <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl">  │
│       <h2>Your Content Here</h2>                                             │
│     </div>                                                                   │
│   )}                                                                         │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ ☁️ DEPLOYMENT                                                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   # Full deployment                                                          │
│   gcloud builds submit --config=cloudbuild.yaml                              │
│                                                                              │
│   # Frontend only                                                            │
│   cd frontend                                                                │
│   gcloud run deploy my-app --source . --region asia-south1                   │
│                                                                              │
│   # View logs                                                                │
│   gcloud run logs read cardano-life-agents                                   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 🔧 AIKEN SMART CONTRACTS                                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   cd contracts                                                               │
│   aiken check          # Validate syntax                                     │
│   aiken build          # Compile to UPLC                                     │
│   aiken address        # Get script address                                  │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 🌐 LIVE URLS                                                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   App:      https://cardano-life-agents-f5izewubea-el.a.run.app              │
│   Network:  Preview Testnet                                                  │
│   Wallet:   Eternl (Chrome Extension)                                        │
│   API:      https://blockfrost.io (previewXlD9QbEVxbzTHiAblJGz0q9Oz5m1bMlX)  │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 🔑 ENV VARIABLES                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   # frontend/.env.local                                                      │
│   NEXT_PUBLIC_BLOCKFROST_KEY=previewXlD9QbEVxbzTHiAblJGz0q9Oz5m1bMlX         │
│   NEXT_PUBLIC_NETWORK=preview                                                │
│   VERTEX_AI_URL=https://asia-south1-PROJECT.cloudfunctions.net/vertex-ai     │
│   BQ_ML_URL=https://asia-south1-PROJECT.cloudfunctions.net/bq-ml-predict     │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 📦 DEPENDENCIES                                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   @meshsdk/core    → Cardano transactions                                    │
│   @meshsdk/react   → Wallet hooks & UI                                       │
│   next             → React framework                                         │
│   tailwindcss      → Styling                                                 │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

╔══════════════════════════════════════════════════════════════════════════════╗
║                           HACKATHON SUCCESS! 🏆                              ║
║                                                                              ║
║   Track 2: AI Agents on Cardano | Prize: $65,000                             ║
║   Grand Finale: November 29-30, 2025, Bengaluru                              ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝
```
