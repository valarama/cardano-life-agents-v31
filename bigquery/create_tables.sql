-- Cardano Life Agents - BigQuery Schema
-- Project: chennai-geniai
-- Dataset: cardano_agents

-- Agents table - stores agent profiles
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.agents` (
  agent_id STRING NOT NULL,
  wallet_address STRING NOT NULL,
  created_at TIMESTAMP NOT NULL,
  last_activity TIMESTAMP,
  preferences JSON,
  status STRING NOT NULL DEFAULT 'active',
  total_interactions INT64 DEFAULT 0,
  total_earnings FLOAT64 DEFAULT 0.0
);

-- Interactions table - stores agent-user conversations
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.interactions` (
  interaction_id STRING NOT NULL,
  agent_id STRING NOT NULL,
  user_query STRING,
  agent_response STRING,
  timestamp TIMESTAMP NOT NULL,
  service_type STRING,
  payment_amount FLOAT64,
  sentiment_score FLOAT64
);

-- Transactions table - stores on-chain transactions
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.transactions` (
  tx_hash STRING NOT NULL,
  agent_id STRING NOT NULL,
  from_address STRING,
  to_address STRING,
  amount_lovelace INT64,
  amount_ada FLOAT64,
  service_type STRING,
  timestamp TIMESTAMP NOT NULL,
  status STRING NOT NULL,
  block_number INT64
);

-- Services table - available agent services
CREATE TABLE IF NOT EXISTS `chennai-geniai.cardano_agents.services` (
  service_id STRING NOT NULL,
  service_name STRING NOT NULL,
  description STRING,
  price_ada FLOAT64 NOT NULL,
  is_active BOOL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL
);

-- Insert default services
INSERT INTO `chennai-geniai.cardano_agents.services` (service_id, service_name, description, price_ada, is_active, created_at)
VALUES
  ('dao_vote', 'DAO Vote Delegation', 'Analyze proposals and delegate votes', 2.0, TRUE, CURRENT_TIMESTAMP()),
  ('financial_planning', 'Financial Planning', 'DeFi strategy and budgeting', 1.0, TRUE, CURRENT_TIMESTAMP()),
  ('market_insights', 'Market Insights', 'Multi-agent market analysis', 1.5, TRUE, CURRENT_TIMESTAMP());
