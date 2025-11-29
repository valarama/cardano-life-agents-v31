-- ════════════════════════════════════════════════════════════════════════════
-- SOKOSUMI MARKETPLACE ANALYTICS - BigQuery Schema
-- Cardano Life Agents | IBW 2025 | Team Agentic Architects
-- ════════════════════════════════════════════════════════════════════════════

-- Create dataset
-- bq mk --dataset --location=asia-south1 chennai-geniai:sokosumi_analytics

-- ════════════════════════════════════════════════════════════════════════════
-- TABLE 1: Agent Hires - Track all agent hiring events
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.sokosumi_analytics.agent_hires` (
  hire_id STRING NOT NULL,
  user_wallet STRING,
  session_id STRING,
  
  -- Agent Details
  agent_id STRING,  -- e.g., 'cmd7w71941db46n13ryag4le9'
  agent_name STRING,  -- e.g., 'Product Reality Check'
  agent_developer STRING,  -- e.g., 'Sokosumi'
  agent_category STRING,  -- Research, Security, Consumer, etc.
  
  -- Job Details
  job_id STRING,  -- Sokosumi job ID
  input_data JSON,  -- User's input (product URL, query, etc.)
  input_type STRING,  -- amazon_url, query_text, image_url
  
  -- Execution
  credits_used FLOAT64,
  estimated_time_minutes FLOAT64,
  actual_time_minutes FLOAT64,
  status STRING,  -- pending, running, completed, failed
  
  -- Results
  result_summary STRING,
  result_data JSON,
  confidence_score FLOAT64,
  
  -- Timestamps
  hire_timestamp TIMESTAMP,
  start_timestamp TIMESTAMP,
  completion_timestamp TIMESTAMP,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
)
PARTITION BY DATE(hire_timestamp)
CLUSTER BY agent_id, user_wallet;

-- ════════════════════════════════════════════════════════════════════════════
-- TABLE 2: Product Reality Check Results - Amazon product analysis
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.sokosumi_analytics.product_reality_checks` (
  check_id STRING NOT NULL,
  hire_id STRING,  -- FK to agent_hires
  user_wallet STRING,
  
  -- Product Info
  amazon_url STRING,
  amazon_asin STRING,
  product_name STRING,
  product_category STRING,
  product_price FLOAT64,
  product_currency STRING,
  
  -- Review Summary
  total_reviews INT64,
  average_rating FLOAT64,
  rating_5_star_pct FLOAT64,
  rating_4_star_pct FLOAT64,
  rating_3_star_pct FLOAT64,
  rating_2_star_pct FLOAT64,
  rating_1_star_pct FLOAT64,
  
  -- Promise Analysis
  total_promises INT64,
  promises_fulfilled INT64,
  promises_partial INT64,
  promises_failed INT64,
  fulfillment_percentage FLOAT64,
  
  -- Insights
  top_strengths ARRAY<STRING>,
  top_concerns ARRAY<STRING>,
  recommendation STRING,  -- buy, consider, avoid
  confidence_score FLOAT64,
  
  -- Raw Data
  marketing_promises JSON,
  promise_analysis JSON,
  executive_summary STRING,
  
  analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
)
PARTITION BY DATE(analyzed_at)
CLUSTER BY product_category, recommendation;

-- ════════════════════════════════════════════════════════════════════════════
-- TABLE 3: Audience Profiles - Extended Audience Profiles results
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.sokosumi_analytics.audience_profiles` (
  profile_id STRING NOT NULL,
  hire_id STRING,
  user_wallet STRING,
  
  -- Query
  audience_query STRING,  -- e.g., "Millennials interested in DeFi"
  depth_level STRING,  -- basic, standard, comprehensive
  
  -- Demographics
  primary_age_range STRING,
  primary_markets ARRAY<STRING>,
  gender_distribution JSON,
  income_levels JSON,
  education_levels JSON,
  
  -- Psychographics
  values ARRAY<STRING>,
  interests ARRAY<STRING>,
  lifestyle_patterns ARRAY<STRING>,
  
  -- Personas Generated
  personas JSON,  -- Array of persona objects
  persona_count INT64,
  
  -- Insights
  key_barriers ARRAY<STRING>,
  key_motivations ARRAY<STRING>,
  trends ARRAY<STRING>,
  strategic_recommendations ARRAY<STRING>,
  
  -- Metadata
  word_count INT64,
  data_sources ARRAY<STRING>,
  confidence_score FLOAT64,
  
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
)
PARTITION BY DATE(generated_at)
CLUSTER BY audience_query;

-- ════════════════════════════════════════════════════════════════════════════
-- TABLE 4: Crowd Insights - Ask The Crowd results
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.sokosumi_analytics.crowd_insights` (
  insight_id STRING NOT NULL,
  hire_id STRING,
  user_wallet STRING,
  
  -- Query
  question STRING,
  target_demographic STRING,
  
  -- Response Summary
  yes_percentage FLOAT64,
  no_percentage FLOAT64,
  maybe_percentage FLOAT64,
  
  -- Demographics Breakdown
  age_breakdown JSON,
  gender_breakdown JSON,
  location_breakdown JSON,
  income_breakdown JSON,
  
  -- Key Findings
  key_insights ARRAY<STRING>,
  sentiment STRING,  -- positive, negative, neutral, mixed
  confidence_score FLOAT64,
  
  -- Panel Info
  panel_size INT64,
  panel_type STRING,  -- synthetic, real, mixed
  
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
)
PARTITION BY DATE(generated_at);

-- ════════════════════════════════════════════════════════════════════════════
-- TABLE 5: Agent Cart - Shopping cart for agent hiring
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.sokosumi_analytics.agent_cart` (
  cart_id STRING NOT NULL,
  user_wallet STRING,
  session_id STRING,
  
  -- Cart Items
  agents JSON,  -- Array of {agent_id, agent_name, credits, input_data}
  total_credits FLOAT64,
  total_ada_estimate FLOAT64,
  
  -- Status
  cart_status STRING,  -- active, checkout, completed, abandoned
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
  updated_at TIMESTAMP,
  checkout_at TIMESTAMP,
  completed_at TIMESTAMP
)
PARTITION BY DATE(created_at)
CLUSTER BY user_wallet;

-- ════════════════════════════════════════════════════════════════════════════
-- TABLE 6: Marketplace Products - Tracked Amazon products for insights
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.sokosumi_analytics.marketplace_products` (
  product_id STRING NOT NULL,
  
  -- Product Info
  amazon_asin STRING,
  amazon_url STRING,
  product_name STRING,
  product_category STRING,
  brand STRING,
  
  -- Current Metrics
  current_price FLOAT64,
  currency STRING,
  current_rating FLOAT64,
  current_reviews INT64,
  
  -- Historical
  price_history JSON,  -- Array of {date, price}
  rating_history JSON,  -- Array of {date, rating}
  
  -- Analysis
  last_reality_check_id STRING,
  last_check_date TIMESTAMP,
  recommendation STRING,
  
  -- Tracking
  tracked_by_users ARRAY<STRING>,
  alert_enabled BOOL,
  
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
  updated_at TIMESTAMP
)
PARTITION BY DATE(created_at)
CLUSTER BY product_category;

-- ════════════════════════════════════════════════════════════════════════════
-- TABLE 7: Customer Insights - Aggregated user behavior
-- ════════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS `chennai-geniai.sokosumi_analytics.customer_insights` (
  insight_id STRING NOT NULL,
  user_wallet STRING,
  
  -- Usage Patterns
  total_hires INT64,
  total_credits_spent FLOAT64,
  favorite_agents ARRAY<STRING>,
  
  -- Product Research
  products_analyzed INT64,
  categories_interested ARRAY<STRING>,
  avg_product_rating_threshold FLOAT64,
  
  -- Audience Research
  audience_queries INT64,
  target_demographics ARRAY<STRING>,
  
  -- Preferences
  preferred_agent_types ARRAY<STRING>,
  typical_input_types ARRAY<STRING>,
  
  -- Engagement
  first_hire_date TIMESTAMP,
  last_hire_date TIMESTAMP,
  avg_hires_per_week FLOAT64,
  
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP()
)
PARTITION BY DATE(last_hire_date)
CLUSTER BY user_wallet;

-- ════════════════════════════════════════════════════════════════════════════
-- VIEWS: Analytics Dashboards
-- ════════════════════════════════════════════════════════════════════════════

-- Daily Sokosumi Usage
CREATE OR REPLACE VIEW `chennai-geniai.sokosumi_analytics.daily_usage` AS
SELECT
  DATE(hire_timestamp) as date,
  COUNT(*) as total_hires,
  COUNT(DISTINCT user_wallet) as unique_users,
  SUM(credits_used) as total_credits,
  AVG(actual_time_minutes) as avg_execution_time,
  COUNTIF(status = 'completed') as successful_hires,
  COUNTIF(status = 'failed') as failed_hires
FROM `chennai-geniai.sokosumi_analytics.agent_hires`
GROUP BY DATE(hire_timestamp)
ORDER BY date DESC;

-- Agent Popularity
CREATE OR REPLACE VIEW `chennai-geniai.sokosumi_analytics.agent_popularity` AS
SELECT
  agent_id,
  agent_name,
  agent_category,
  COUNT(*) as total_hires,
  SUM(credits_used) as total_credits,
  AVG(confidence_score) as avg_confidence,
  COUNTIF(status = 'completed') / COUNT(*) * 100 as success_rate
FROM `chennai-geniai.sokosumi_analytics.agent_hires`
GROUP BY agent_id, agent_name, agent_category
ORDER BY total_hires DESC;

-- Product Categories Analysis
CREATE OR REPLACE VIEW `chennai-geniai.sokosumi_analytics.product_category_insights` AS
SELECT
  product_category,
  COUNT(*) as products_analyzed,
  AVG(average_rating) as avg_rating,
  AVG(fulfillment_percentage) as avg_promise_fulfillment,
  COUNTIF(recommendation = 'buy') as buy_recommendations,
  COUNTIF(recommendation = 'avoid') as avoid_recommendations
FROM `chennai-geniai.sokosumi_analytics.product_reality_checks`
GROUP BY product_category
ORDER BY products_analyzed DESC;

-- Cart Conversion Funnel
CREATE OR REPLACE VIEW `chennai-geniai.sokosumi_analytics.cart_funnel` AS
SELECT
  DATE(created_at) as date,
  COUNT(*) as carts_created,
  COUNTIF(cart_status = 'checkout') as checkout_started,
  COUNTIF(cart_status = 'completed') as completed,
  COUNTIF(cart_status = 'abandoned') as abandoned,
  AVG(total_credits) as avg_cart_value
FROM `chennai-geniai.sokosumi_analytics.agent_cart`
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- ════════════════════════════════════════════════════════════════════════════
-- SAMPLE DATA: Insert demo records
-- ════════════════════════════════════════════════════════════════════════════

INSERT INTO `chennai-geniai.sokosumi_analytics.agent_hires`
(hire_id, user_wallet, session_id, agent_id, agent_name, agent_developer, agent_category, job_id, credits_used, estimated_time_minutes, status, hire_timestamp)
VALUES
('hire_001', 'addr_test1_demo', 'sess_001', 'cmd7w71941db46n13ryag4le9', 'Product Reality Check', 'Sokosumi', 'Research', 'job_001', 4, 5, 'completed', CURRENT_TIMESTAMP()),
('hire_002', 'addr_test1_demo', 'sess_001', 'cmevimm8f028djy049wsx8vip', 'Ask The Crowd', 'Factor168', 'Research', 'job_002', 3, 6, 'completed', CURRENT_TIMESTAMP()),
('hire_003', 'addr_test1_demo2', 'sess_002', 'cmfmrem1x02uil104cgy5i6oa', 'Extended Audience Profiles', 'Serviceplan', 'Research', 'job_003', 41, 26, 'running', CURRENT_TIMESTAMP());

INSERT INTO `chennai-geniai.sokosumi_analytics.product_reality_checks`
(check_id, hire_id, user_wallet, amazon_url, amazon_asin, product_name, product_category, total_reviews, average_rating, fulfillment_percentage, top_strengths, top_concerns, recommendation, confidence_score, executive_summary)
VALUES
('check_001', 'hire_001', 'addr_test1_demo', 'https://amazon.de/dp/B0CZZCJGWL', 'B0CZZCJGWL', 'SereneLife Mobile Air Conditioner 4-in-1', 'Home Appliances', 2968, 4.0, 65.0, 
 ['4-in-1 functionality', 'Easy mobility', 'Year-round use'], 
 ['Noise level higher than claimed', 'Limited room coverage', 'Window kit issues'],
 'consider', 0.85,
 'The SereneLife 4-in-1 AC fulfills 60-70% of marketing promises. Best for small-medium rooms, but noise is a major concern.');

INSERT INTO `chennai-geniai.sokosumi_analytics.crowd_insights`
(insight_id, hire_id, user_wallet, question, target_demographic, yes_percentage, no_percentage, maybe_percentage, sentiment, confidence_score, panel_size)
VALUES
('insight_001', 'hire_002', 'addr_test1_demo', 'Would you use a DeFi app for staking your crypto?', 'Tech professionals 25-40', 67.0, 10.0, 23.0, 'positive', 0.82, 1000);

-- ════════════════════════════════════════════════════════════════════════════
-- ML MODEL: Predict product recommendation
-- ════════════════════════════════════════════════════════════════════════════

CREATE OR REPLACE MODEL `chennai-geniai.sokosumi_analytics.product_recommendation_model`
OPTIONS(model_type='LOGISTIC_REG', input_label_cols=['recommendation']) AS
SELECT
  average_rating,
  total_reviews,
  fulfillment_percentage,
  ARRAY_LENGTH(top_strengths) as strength_count,
  ARRAY_LENGTH(top_concerns) as concern_count,
  recommendation
FROM `chennai-geniai.sokosumi_analytics.product_reality_checks`
WHERE recommendation IS NOT NULL;
