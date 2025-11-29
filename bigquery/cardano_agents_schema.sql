-- ════════════════════════════════════════════════════════════════════
-- CARDANO LIFE AGENTS - BigQuery Analytics Schema
-- Track 2: AI Agents on Cardano | IBW 2025
-- Team: Agentic Architects
-- ════════════════════════════════════════════════════════════════════

-- Create Dataset (run once)
-- CREATE SCHEMA IF NOT EXISTS `chennai-geniai.cardano_agents`;

-- ════════════════════════════════════════════════════════════════════
-- TABLE 1: Agent Interactions (Core Analytics)
-- ════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.agent_interactions` (
  interaction_id STRING NOT NULL,
  session_id STRING,
  wallet_address STRING,
  
  -- Interaction Details
  query_text STRING,
  response_text STRING,
  intent_detected STRING,  -- defi, governance, code, help, chat
  confidence_score FLOAT64,
  
  -- Agent Info
  agent_type STRING,  -- primary, defi_specialist, governance_expert, code_generator
  agent_mode STRING,  -- single, multi_agent
  collaborating_agents ARRAY<STRING>,
  
  -- Timing
  request_timestamp TIMESTAMP,
  response_timestamp TIMESTAMP,
  latency_ms INT64,
  
  -- Cost & Monetization
  query_cost_ada FLOAT64,
  payment_status STRING,  -- pending, completed, failed
  masumi_transaction_id STRING,
  
  -- Metadata
  source_tab STRING,  -- chat, defi, dao, builder, help
  user_satisfaction INT64,  -- 1-5 rating
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

-- ════════════════════════════════════════════════════════════════════
-- TABLE 2: DeFi Analytics
-- ════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.defi_analytics` (
  analysis_id STRING NOT NULL,
  wallet_address STRING,
  
  -- Protocol Analysis
  protocol_name STRING,  -- Minswap, SundaeSwap, Liqwid, etc.
  protocol_category STRING,  -- DEX, Lending, Yield, Staking
  
  -- Metrics Captured
  tvl_usd FLOAT64,
  apy_current FLOAT64,
  volume_24h FLOAT64,
  
  -- User-Specific
  user_position_ada FLOAT64,
  recommended_action STRING,  -- stake, provide_lp, withdraw, hold
  risk_score FLOAT64,  -- 0-100
  
  -- AI Analysis
  ai_summary STRING,
  sentiment STRING,  -- bullish, bearish, neutral
  
  analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

-- ════════════════════════════════════════════════════════════════════
-- TABLE 3: DAO Governance Analytics
-- ════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.dao_governance` (
  vote_id STRING NOT NULL,
  wallet_address STRING,
  
  -- Proposal Info
  proposal_id STRING,  -- CIP-1694, CIP-95, etc.
  proposal_title STRING,
  proposal_category STRING,  -- governance, technical, funding
  
  -- Voting
  vote_cast STRING,  -- yes, no, abstain
  voting_power_ada FLOAT64,
  delegation_status STRING,
  drep_delegated_to STRING,
  
  -- AI Recommendation
  ai_recommendation STRING,  -- yes, no, abstain
  recommendation_reasoning STRING,
  confidence_score FLOAT64,
  
  -- Outcome
  proposal_status STRING,  -- active, passed, rejected
  for_votes FLOAT64,
  against_votes FLOAT64,
  
  voted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

-- ════════════════════════════════════════════════════════════════════
-- TABLE 4: Code Generation Analytics
-- ════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.code_generation` (
  generation_id STRING NOT NULL,
  wallet_address STRING,
  
  -- Template Info
  template_type STRING,  -- token_minting, nft_collection, vesting, escrow, staking, dex, dao, oracle
  template_name STRING,
  
  -- Configuration
  config_json STRING,  -- JSON of user configuration
  
  -- Generated Code
  code_language STRING,  -- aiken, plutus, haskell
  code_lines INT64,
  code_complexity STRING,  -- simple, medium, complex
  
  -- Deployment
  deployment_status STRING,  -- generated, deployed, failed
  testnet_tx_hash STRING,
  mainnet_tx_hash STRING,
  
  -- Quality
  compilation_success BOOL,
  user_modified BOOL,
  
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

-- ════════════════════════════════════════════════════════════════════
-- TABLE 5: Masumi Agent Marketplace
-- ════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.masumi_agents` (
  agent_id STRING NOT NULL,
  owner_wallet STRING,
  
  -- Agent Profile
  agent_name STRING,
  agent_description STRING,
  capabilities ARRAY<STRING>,
  
  -- Pricing
  price_per_query_ada FLOAT64,
  subscription_monthly_ada FLOAT64,
  
  -- Performance
  total_queries INT64,
  total_earnings_ada FLOAT64,
  average_rating FLOAT64,
  
  -- Status
  registration_status STRING,  -- pending, active, suspended
  masumi_did STRING,
  
  registered_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

-- ════════════════════════════════════════════════════════════════════
-- TABLE 6: Customer Support Conversations (CCAI Integration)
-- ════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.support_conversations` (
  conversation_id STRING NOT NULL,
  session_id STRING,
  wallet_address STRING,
  
  -- Dialogflow Info
  dialogflow_session STRING,
  detected_intent STRING,
  intent_confidence FLOAT64,
  
  -- Conversation
  user_message STRING,
  agent_response STRING,
  sentiment STRING,  -- positive, negative, neutral
  
  -- Escalation
  escalated_to_human BOOL,
  escalation_reason STRING,
  resolution_status STRING,  -- resolved, pending, escalated
  
  -- CSAT
  customer_satisfaction INT64,  -- 1-5
  feedback_text STRING,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

-- ════════════════════════════════════════════════════════════════════
-- TABLE 7: User Profiles & Preferences
-- ════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.user_profiles` (
  wallet_address STRING NOT NULL,
  
  -- Profile
  user_tier STRING,  -- free, premium, enterprise
  registration_date DATE,
  
  -- Preferences
  preferred_language STRING,
  notification_enabled BOOL,
  agent_personality STRING,  -- professional, friendly, technical
  
  -- Usage Stats
  total_queries INT64,
  total_spent_ada FLOAT64,
  favorite_features ARRAY<STRING>,
  
  -- Risk Profile
  risk_tolerance STRING,  -- conservative, moderate, aggressive
  investment_experience STRING,  -- beginner, intermediate, advanced
  
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
);

-- ════════════════════════════════════════════════════════════════════
-- VIEWS: Analytics Dashboards
-- ════════════════════════════════════════════════════════════════════

-- View 1: Daily Agent Usage
CREATE OR REPLACE VIEW `chennai-geniai.cardano_agents.daily_usage_stats` AS
SELECT
  DATE(request_timestamp) as date,
  COUNT(*) as total_interactions,
  COUNT(DISTINCT wallet_address) as unique_users,
  COUNT(DISTINCT session_id) as unique_sessions,
  AVG(latency_ms) as avg_latency_ms,
  SUM(query_cost_ada) as total_revenue_ada,
  COUNTIF(agent_mode = 'multi_agent') as multi_agent_queries
FROM `chennai-geniai.cardano_agents.agent_interactions`
GROUP BY DATE(request_timestamp)
ORDER BY date DESC;

-- View 2: Intent Distribution
CREATE OR REPLACE VIEW `chennai-geniai.cardano_agents.intent_analytics` AS
SELECT
  intent_detected,
  COUNT(*) as query_count,
  AVG(confidence_score) as avg_confidence,
  AVG(latency_ms) as avg_latency,
  SUM(query_cost_ada) as revenue_ada
FROM `chennai-geniai.cardano_agents.agent_interactions`
WHERE request_timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
GROUP BY intent_detected
ORDER BY query_count DESC;

-- View 3: DeFi Protocol Popularity
CREATE OR REPLACE VIEW `chennai-geniai.cardano_agents.defi_protocol_stats` AS
SELECT
  protocol_name,
  COUNT(*) as analysis_count,
  AVG(tvl_usd) as avg_tvl,
  AVG(apy_current) as avg_apy,
  AVG(risk_score) as avg_risk_score,
  COUNTIF(recommended_action = 'stake') as stake_recommendations,
  COUNTIF(recommended_action = 'provide_lp') as lp_recommendations
FROM `chennai-geniai.cardano_agents.defi_analytics`
GROUP BY protocol_name
ORDER BY analysis_count DESC;

-- View 4: Code Generation Stats
CREATE OR REPLACE VIEW `chennai-geniai.cardano_agents.code_gen_stats` AS
SELECT
  template_type,
  COUNT(*) as total_generated,
  COUNTIF(compilation_success = TRUE) as successful_compilations,
  COUNTIF(deployment_status = 'deployed') as deployed_contracts,
  AVG(code_lines) as avg_code_lines
FROM `chennai-geniai.cardano_agents.code_generation`
GROUP BY template_type
ORDER BY total_generated DESC;

-- View 5: Customer Support Metrics
CREATE OR REPLACE VIEW `chennai-geniai.cardano_agents.support_metrics` AS
SELECT
  DATE(created_at) as date,
  COUNT(*) as total_conversations,
  AVG(customer_satisfaction) as avg_csat,
  COUNTIF(escalated_to_human = TRUE) as escalations,
  COUNTIF(resolution_status = 'resolved') as resolved_count,
  SAFE_DIVIDE(COUNTIF(resolution_status = 'resolved'), COUNT(*)) * 100 as resolution_rate
FROM `chennai-geniai.cardano_agents.support_conversations`
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- ════════════════════════════════════════════════════════════════════
-- SAMPLE DATA INSERT (for demo)
-- ════════════════════════════════════════════════════════════════════

INSERT INTO `chennai-geniai.cardano_agents.agent_interactions` 
(interaction_id, session_id, wallet_address, query_text, response_text, intent_detected, confidence_score, agent_type, agent_mode, request_timestamp, response_timestamp, latency_ms, query_cost_ada, payment_status, source_tab)
VALUES
('int_001', 'sess_001', 'addr_test1_demo', 'What is the best DeFi strategy for 10000 ADA?', 'Based on current yields...', 'defi', 0.95, 'defi_specialist', 'single', CURRENT_TIMESTAMP(), CURRENT_TIMESTAMP(), 1250, 0.1, 'completed', 'chat'),
('int_002', 'sess_001', 'addr_test1_demo', 'Explain CIP-1694 governance', 'CIP-1694 introduces Voltaire...', 'governance', 0.92, 'governance_expert', 'single', CURRENT_TIMESTAMP(), CURRENT_TIMESTAMP(), 980, 0.1, 'completed', 'dao'),
('int_003', 'sess_002', 'addr_test1_demo2', 'Generate token minting contract', '// Token Minting Contract...', 'code', 0.98, 'code_generator', 'single', CURRENT_TIMESTAMP(), CURRENT_TIMESTAMP(), 2100, 1.0, 'completed', 'builder');

INSERT INTO `chennai-geniai.cardano_agents.defi_analytics`
(analysis_id, wallet_address, protocol_name, protocol_category, tvl_usd, apy_current, user_position_ada, recommended_action, risk_score, ai_summary, sentiment)
VALUES
('defi_001', 'addr_test1_demo', 'Minswap', 'DEX', 45200000, 12.5, 5000, 'provide_lp', 35, 'Minswap offers competitive yields...', 'bullish'),
('defi_002', 'addr_test1_demo', 'Liqwid', 'Lending', 28500000, 8.2, 3000, 'stake', 25, 'Liqwid provides stable lending...', 'neutral');

INSERT INTO `chennai-geniai.cardano_agents.support_conversations`
(conversation_id, session_id, wallet_address, dialogflow_session, detected_intent, intent_confidence, user_message, agent_response, sentiment, escalated_to_human, resolution_status, customer_satisfaction)
VALUES
('conv_001', 'sess_001', 'addr_test1_demo', 'df_sess_001', 'wallet_help', 0.89, 'How do I connect my Eternl wallet?', 'To connect Eternl wallet, click Connect Wallet...', 'neutral', FALSE, 'resolved', 5),
('conv_002', 'sess_002', 'addr_test1_demo2', 'df_sess_002', 'defi_question', 0.85, 'What is impermanent loss?', 'Impermanent loss occurs when...', 'neutral', FALSE, 'resolved', 4);
