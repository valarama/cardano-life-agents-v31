-- ═══════════════════════════════════════════════════════════════════════════
-- CARDANO LIFE AGENTS - WORKSHOP KNOWLEDGE RAG TABLE
-- BigQuery Schema for 7 Workshops + Use Cases
-- ═══════════════════════════════════════════════════════════════════════════

-- Create dataset if not exists
-- bq mk --dataset chennai-geniai:cardano_knowledge

-- Workshop Knowledge Table (RAG Source)
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_knowledge.workshops` (
  id STRING NOT NULL,
  workshop_number INT64,
  workshop_title STRING,
  topic STRING,
  subtopic STRING,
  level STRING,  -- Beginner, Intermediate, Advanced
  explanation TEXT,
  code_example TEXT,
  commands TEXT,
  links ARRAY<STRING>,
  video_url STRING,
  video_timestamp STRING,
  project_usage STRING,
  tags ARRAY<STRING>,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
  embedding ARRAY<FLOAT64>  -- For vector search
);

-- Use Cases Table
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_knowledge.use_cases` (
  id STRING NOT NULL,
  category STRING,  -- DeFi, DAO, NFT, Privacy, Gaming, AI
  title STRING,
  description TEXT,
  workshops_required ARRAY<INT64>,  -- Which workshops needed
  difficulty STRING,
  estimated_hours INT64,
  tech_stack ARRAY<STRING>,
  code_template STRING,
  example_projects ARRAY<STRING>,
  tags ARRAY<STRING>
);

-- Insert Workshop 1 Data
INSERT INTO `chennai-geniai.cardano_knowledge.workshops` VALUES
('w1-eutxo', 1, 'Getting Started with Cardano Development', 'eUTxO Model', 'Core Concept', 'Beginner',
 'Extended UTXO model - Unlike Ethereum accounts, Cardano uses transaction outputs. Benefits: No gas wars, true parallelism, predictable fees.',
 'cardano-cli query utxo --address addr_test1...',
 'curl -sSfL https://install.aiken-lang.org | bash',
 ['https://docs.cardano.org/learn/eutxo-explained'],
 'https://www.youtube.com/watch?v=VIDEO_ID_1', '0:00',
 'Core of all Cardano Life Agents transactions',
 ['cardano', 'utxo', 'fundamentals'], CURRENT_TIMESTAMP(), []),

('w1-ouroboros', 1, 'Getting Started with Cardano Development', 'Ouroboros PoS', 'Consensus', 'Beginner',
 'Provably secure Proof-of-Stake. Stake ADA = chance to create blocks. Delegation gives 4-5% APY without custody risk.',
 NULL,
 'cardano-cli stake-address registration-certificate',
 ['https://docs.cardano.org/learn/ouroboros-overview'],
 'https://www.youtube.com/watch?v=VIDEO_ID_1', '15:00',
 'Staking integration in DeFi tab',
 ['staking', 'consensus', 'rewards'], CURRENT_TIMESTAMP(), []),

('w1-wallet', 1, 'Getting Started with Cardano Development', 'Wallet Setup', 'Tools', 'Beginner',
 'Create testnet wallet with Eternl. Get 10,000 tADA from faucet for development.',
 NULL,
 'https://testnets.cardano.org/en/testnets/cardano/tools/faucet/',
 ['https://eternl.io', 'https://docs.cardano.org/cardano-testnet/tools/faucet'],
 'https://www.youtube.com/watch?v=VIDEO_ID_1', '5:00',
 'Wallet connection in dashboard',
 ['wallet', 'eternl', 'testnet'], CURRENT_TIMESTAMP(), []);

-- Insert Workshop 2 Data
INSERT INTO `chennai-geniai.cardano_knowledge.workshops` VALUES
('w2-meshjs', 2, 'Building Your First Cardano dApp', 'MeshJS', 'SDK', 'Intermediate',
 'Best wallet connector for Cardano dApps. Supports Eternl, Nami, Flint, Lace, Yoroi. CIP-30 compliant.',
 'import { BrowserWallet } from "@meshsdk/core";\nconst wallet = await BrowserWallet.enable("eternl");\nconst address = await wallet.getChangeAddress();',
 'npm install @meshsdk/core @meshsdk/react',
 ['https://meshjs.dev', 'https://github.com/meshjs'],
 'https://www.youtube.com/watch?v=AVD0iFRTJig', '0:00',
 'Used in our dashboard for wallet integration',
 ['meshjs', 'wallet', 'dapp'], CURRENT_TIMESTAMP(), []),

('w2-blockfrost', 2, 'Building Your First Cardano dApp', 'Blockfrost', 'API', 'Intermediate',
 'Query blockchain data without running a node. Free tier available. Get UTXOs, transactions, assets.',
 'const utxos = await fetch(`https://cardano-preprod.blockfrost.io/api/v0/addresses/${addr}/utxos`, { headers: { project_id: "YOUR_KEY" }});',
 NULL,
 ['https://blockfrost.io', 'https://docs.blockfrost.io'],
 'https://www.youtube.com/watch?v=AVD0iFRTJig', '30:00',
 'Real-time blockchain queries in DeFi tab',
 ['blockfrost', 'api', 'query'], CURRENT_TIMESTAMP(), []),

('w2-tictactoe', 2, 'Building Your First Cardano dApp', 'Tic-Tac-Toe Game', 'Project', 'Intermediate',
 'Full dApp example: Two players bet ADA, winner claims pot. Shows UTxO state management.',
 'type BoardState = { board: (string|null)[]; current_player: "X"|"O"; bet: number; }',
 'git clone https://github.com/meshjs/cardano-tic-tac-toe',
 ['https://github.com/meshjs/cardano-tic-tac-toe'],
 'https://www.youtube.com/watch?v=AVD0iFRTJig', '45:00',
 'Reference for building interactive dApps',
 ['game', 'betting', 'utxo'], CURRENT_TIMESTAMP(), []);

-- Insert Workshop 3 Data (AI Agents - Our Track!)
INSERT INTO `chennai-geniai.cardano_knowledge.workshops` VALUES
('w3-masumi', 3, 'AI-Powered Applications on Cardano', 'Masumi Network', 'AI Infrastructure', 'Advanced',
 'Decentralized AI agent network. Agent wallets, DID identity, monetization, collaboration. Built on Cardano.',
 'agent_did = "did:masumi:cardano:preview:agent_123"\nearnings = await masumi.get_earnings(agent_did)',
 NULL,
 ['https://masumi.network', 'https://github.com/masumi-network'],
 'https://www.youtube.com/watch?v=VIDEO_ID_3', '0:00',
 'Core infrastructure for Cardano Life Agents',
 ['masumi', 'ai', 'agents', 'monetization'], CURRENT_TIMESTAMP(), []),

('w3-agent-flow', 3, 'AI-Powered Applications on Cardano', 'Agent Architecture', 'Design', 'Advanced',
 'Off-chain AI processing + on-chain execution. LLM thinks, Cardano executes, Hydra speeds up, Midnight protects.',
 'User → AI (Gemini) → Decision → Aiken Validator → Cardano TX',
 NULL,
 ['https://cardano-life-agents-v3-372848468363.asia-south1.run.app'],
 'https://www.youtube.com/watch?v=VIDEO_ID_3', '20:00',
 'Architecture of our dApp',
 ['architecture', 'hybrid', 'llm'], CURRENT_TIMESTAMP(), []),

('w3-use-cases', 3, 'AI-Powered Applications on Cardano', 'Winning Ideas', 'Projects', 'Advanced',
 'Resume screening (privacy via Midnight), Personal finance buddy (executes payments), Study-plan agent (rewards with ADA).',
 NULL, NULL,
 ['https://hack2skill.com/cardano-hackathon-asia-2025'],
 'https://www.youtube.com/watch?v=VIDEO_ID_3', '40:00',
 'Inspiration for agent features',
 ['ideas', 'hackathon', 'projects'], CURRENT_TIMESTAMP(), []);

-- Insert Workshop 4 Data
INSERT INTO `chennai-geniai.cardano_knowledge.workshops` VALUES
('w4-aiken-basics', 4, 'Build with Aiken Deep Dive', 'Aiken Basics', 'Language', 'Intermediate',
 '10x less code than Plutus. Human readable, built-in tests, strong typing. Modern smart contract language.',
 'validator hello_cardano {\n  fn spend(_d: Void, _r: Void, _ctx: ScriptContext) -> Bool {\n    true\n  }\n}',
 'curl -sSfL https://install.aiken-lang.org | bash\nak new my-project\nak check\nak build',
 ['https://aiken-lang.org', 'https://aiken-lang.org/playground'],
 'https://www.youtube.com/watch?v=VIDEO_ID_4', '0:00',
 'All smart contracts in Builder tab',
 ['aiken', 'smart-contracts', 'language'], CURRENT_TIMESTAMP(), []),

('w4-gift-card', 4, 'Build with Aiken Deep Dive', 'Gift Card Example', 'Pattern', 'Intermediate',
 'One-owner validator pattern. Only the owner (datum) can spend. Perfect for rewards, escrow.',
 'validator gift_card {\n  fn spend(datum: PubKeyHash, _r: Void, ctx: ScriptContext) -> Bool {\n    list.has(ctx.transaction.extra_signatories, datum)\n  }\n}',
 'ak new gift-card\nak check\nak build\nak address',
 ['https://aiken-lang.org/examples'],
 'https://www.youtube.com/watch?v=VIDEO_ID_4', '30:00',
 'Reward system for agents',
 ['pattern', 'ownership', 'rewards'], CURRENT_TIMESTAMP(), []),

('w4-testing', 4, 'Build with Aiken Deep Dive', 'Testing Contracts', 'Quality', 'Intermediate',
 'Built-in test framework. Write tests alongside validators. Run with ak check.',
 'test gift_card_owner_can_spend {\n  let owner = #"abc123..."\n  gift_card.spend(owner, Void, mock_context(owner))\n}',
 'ak check --match gift_card',
 ['https://aiken-lang.org/language-tour/testing'],
 'https://www.youtube.com/watch?v=VIDEO_ID_4', '50:00',
 'Quality assurance for generated code',
 ['testing', 'quality', 'verification'], CURRENT_TIMESTAMP(), []);

-- Insert Workshop 5 Data
INSERT INTO `chennai-geniai.cardano_knowledge.workshops` VALUES
('w5-midnight', 5, 'Midnight Privacy Layer', 'Midnight Overview', 'Privacy', 'Advanced',
 'Cardano ZK sidechain. Hide amounts, identities, logic with zero-knowledge proofs. Full privacy.',
 NULL,
 'https://midnight.network/devnet',
 ['https://midnight.network', 'https://docs.midnight.network'],
 'https://www.youtube.com/watch?v=VIDEO_ID_5', '0:00',
 'User privacy for sensitive agent data',
 ['midnight', 'privacy', 'zk'], CURRENT_TIMESTAMP(), []),

('w5-compact', 5, 'Midnight Privacy Layer', 'Compact Language', 'Language', 'Advanced',
 'TypeScript-like language for Midnight circuits. Define private computations that verify without revealing.',
 'circuit private_transfer(from: Address, to: Address, amount: Field) {\n  // Hidden from chain\n  assert(balance[from] >= amount);\n  balance[from] -= amount;\n  balance[to] += amount;\n}',
 NULL,
 ['https://docs.midnight.network/develop/compact'],
 'https://www.youtube.com/watch?v=VIDEO_ID_5', '25:00',
 'Private salary, medical data, sealed bids',
 ['compact', 'circuits', 'zk-proofs'], CURRENT_TIMESTAMP(), []);

-- Insert Workshop 6 Data
INSERT INTO `chennai-geniai.cardano_knowledge.workshops` VALUES
('w6-hydra', 6, 'Scaling with Hydra Layer 2', 'Hydra Overview', 'Scaling', 'Advanced',
 'Off-chain super-speed channels. <1 second finality, 1000 TPS per head, 100 heads = 100,000+ TPS. Still 100% secure.',
 NULL,
 'cabal install hydra-node\nhydra-node --testnet',
 ['https://hydra.family', 'https://github.com/cardano-scaling/hydra'],
 'https://www.youtube.com/watch?v=Vbpj233CoEs', '0:00',
 'Real-time agent actions and microtransactions',
 ['hydra', 'layer2', 'scaling'], CURRENT_TIMESTAMP(), []),

('w6-head', 6, 'Scaling with Hydra Layer 2', 'Hydra Head Protocol', 'Protocol', 'Advanced',
 'Open head → transact off-chain → close head. All parties must agree. Instant finality within head.',
 'hydra-node --socket-path node.socket --api-host 0.0.0.0 --api-port 4001',
 NULL,
 ['https://hydra.family/head-protocol'],
 'https://www.youtube.com/watch?v=Vbpj233CoEs', '30:00',
 'Fast DeFi operations in yield optimizer',
 ['head', 'protocol', 'finality'], CURRENT_TIMESTAMP(), []);

-- Insert Workshop 7 Data (Assumed - Full dApp Integration)
INSERT INTO `chennai-geniai.cardano_knowledge.workshops` VALUES
('w7-integration', 7, 'Full dApp Integration & Deployment', 'End-to-End', 'Integration', 'Advanced',
 'Combine all pieces: Aiken contracts + MeshJS frontend + Blockfrost + AI + Hydra + Midnight. Deploy to GCP.',
 NULL,
 'gcloud run deploy cardano-life-agents --source=. --region=asia-south1 --allow-unauthenticated',
 ['https://cloud.google.com/run'],
 'https://www.youtube.com/watch?v=VIDEO_ID_7', '0:00',
 'Full production deployment',
 ['deployment', 'gcp', 'production'], CURRENT_TIMESTAMP(), []),

('w7-hackathon', 7, 'Full dApp Integration & Deployment', 'Hackathon Success', 'Strategy', 'Advanced',
 'Demo in 2 minutes: Problem → Solution → Live Demo → Impact. Focus on innovation, feasibility, Cardano integration.',
 NULL, NULL,
 ['https://hack2skill.com/cardano-hackathon-asia-2025'],
 'https://www.youtube.com/watch?v=VIDEO_ID_7', '45:00',
 'Winning presentation strategy',
 ['hackathon', 'presentation', 'demo'], CURRENT_TIMESTAMP(), []);

-- Insert Use Cases
INSERT INTO `chennai-geniai.cardano_knowledge.use_cases` VALUES
('uc-defi-yield', 'DeFi', 'Yield Optimizer Agent', 
 'AI agent that analyzes DeFi protocols, recommends allocations, and can execute investments automatically.',
 [1, 2, 3, 6], 'Advanced', 40,
 ['Aiken', 'MeshJS', 'Gemini AI', 'Blockfrost', 'Hydra'],
 'defi_agent.ak', ['Minswap', 'SundaeSwap', 'Liqwid'],
 ['defi', 'yield', 'automation']),

('uc-dao-vote', 'DAO', 'Governance Voting Assistant',
 'AI analyzes proposals, provides recommendations, can delegate or execute votes based on user preferences.',
 [1, 2, 3, 4], 'Intermediate', 30,
 ['Aiken', 'MeshJS', 'Gemini AI', 'CIP-1694'],
 'dao_agent.ak', ['Catalyst', 'DReps'],
 ['dao', 'voting', 'governance']),

('uc-nft-creator', 'NFT', 'NFT Collection Agent',
 'Generates NFT metadata, mints collections, manages royalties, integrates with marketplaces.',
 [1, 2, 4], 'Intermediate', 25,
 ['Aiken', 'MeshJS', 'CIP-25', 'CIP-68'],
 'nft_minting.ak', ['JPG Store', 'CNFT.io'],
 ['nft', 'minting', 'art']),

('uc-privacy-salary', 'Privacy', 'Private Salary Payments',
 'Midnight-based salary distribution with hidden amounts and identities. Perfect for payroll.',
 [1, 5], 'Advanced', 50,
 ['Compact', 'Midnight', 'ZK-proofs'],
 'private_payroll.compact', ['Enterprise HR'],
 ['privacy', 'salary', 'midnight']),

('uc-gaming', 'Gaming', 'Betting & Rewards Game',
 'On-chain game with ADA stakes. Inspired by Tic-Tac-Toe workshop. Fast with Hydra.',
 [1, 2, 4, 6], 'Intermediate', 35,
 ['Aiken', 'MeshJS', 'Hydra', 'React'],
 'game_validator.ak', ['Cardano Tic-Tac-Toe'],
 ['gaming', 'betting', 'rewards']),

('uc-ai-companion', 'AI', 'Personal AI Companion',
 'Self-learning agent that remembers preferences, executes tasks, earns via Masumi Network.',
 [1, 2, 3, 4, 5, 6], 'Advanced', 60,
 ['Aiken', 'Gemini AI', 'Masumi', 'BigQuery', 'Hydra', 'Midnight'],
 'companion_agent.ak', ['Cardano Life Agents'],
 ['ai', 'companion', 'masumi']);

-- Create View for Workshop Summary
CREATE OR REPLACE VIEW `chennai-geniai.cardano_knowledge.workshop_summary` AS
SELECT 
  workshop_number,
  workshop_title,
  COUNT(*) as topic_count,
  ARRAY_AGG(DISTINCT level) as levels,
  ARRAY_AGG(DISTINCT topic) as topics,
  MAX(video_url) as video_url
FROM `chennai-geniai.cardano_knowledge.workshops`
GROUP BY workshop_number, workshop_title
ORDER BY workshop_number;

-- Create View for Use Case Recommendations
CREATE OR REPLACE VIEW `chennai-geniai.cardano_knowledge.use_case_recommendations` AS
SELECT 
  u.category,
  u.title,
  u.difficulty,
  u.estimated_hours,
  ARRAY_LENGTH(u.workshops_required) as workshops_needed,
  u.tech_stack,
  u.description
FROM `chennai-geniai.cardano_knowledge.use_cases` u
ORDER BY u.estimated_hours;
