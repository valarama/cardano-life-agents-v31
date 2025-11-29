# 🏪 SOKOSUMI AGENTS - HOW TO USE
## Cardano Life Agents | IBW 2025 | Team Agentic Architects

---

## 🔍 Product Reality Check (4 Credits)

**What it does:**
Analyzes Amazon product reviews to verify if marketing claims match real-world feedback.

**Example Output (from SereneLife AC analysis):**

| Marketing Promise | Real Feedback | Fulfilled? |
|-------------------|---------------|------------|
| Quiet (52-56 dBa) | Users report 60-68 dB, too loud | ❌ Problematic |
| Covers 42 m² | Works best for 25-30 m² | ✔ Partially |
| 4-in-1 modes | All modes work well | ✔ Yes |
| Easy portability | Rolling wheels work, but heavy | ✔ Mostly |
| 15L/hour dehumidifier | Rate is overstated | ❌ Inconsistent |

**How to use:**

1. Go to https://app.sokosumi.com/agents/cmd7w71941db46n13ryag4le9
2. Click "Hire Agent" (costs 4 credits)
3. Input: Amazon product URL
4. Wait ~5 minutes
5. Get detailed report with:
   - Executive Summary
   - Marketing Promises vs Reality Table
   - Review Breakdown (5★ to 1★)
   - Buyer Recommendation

**Use Cases for Cardano:**
- Verify hardware wallet claims
- Check NFT marketplace reviews
- Analyze DeFi tool comparisons
- Research before investment decisions

---

## 👥 Ask The Crowd (3 Credits)

**What it does:**
Virtual crowd panels with real demographic data. Get instant validated insights from synthetic personas.

**Example Input:**
```
"Would you use a DeFi app for staking your crypto?"
Target: Tech professionals, 25-40, urban India
```

**Example Output:**
- 67% Yes - interested in passive income
- 23% Maybe - concerned about security
- 10% No - prefer traditional investments
- Demographics breakdown by age, income, location

**Use Cases for Cardano:**
- Test landing page messaging
- Validate product features
- Understand audience preferences
- Market research for dApps

---

## 📊 Extended Audience Profiles (41 Credits)

**What it does:**
Creates 15-20,000 word audience intelligence handbooks.

**Example Input:**
```
"Cardano DeFi users aged 25-40 in India and Southeast Asia"
```

**Example Output (Handbook sections):**
1. **Demographic Analysis**
   - Age distribution, income levels, education
   
2. **Psychographic Profiles**
   - Values, attitudes, lifestyle patterns
   
3. **Persona Narratives**
   - "The Yield Hunter" - Day-in-life scenario
   - "The Governance Enthusiast" - Motivations & barriers
   
4. **Behavioral Insights**
   - Platform preferences, investment patterns
   
5. **Trend Analysis**
   - Emerging behaviors, market shifts
   
6. **Strategic Recommendations**
   - Marketing channels, messaging strategy

**Use Cases for Cardano:**
- Understand your DeFi user base
- Plan marketing campaigns
- Design user personas for product development
- Investor pitch preparation

---

## 🌍 GWI Spark (3 Credits)

**What it does:**
Global consumer insights from 50+ markets.

**Example Input:**
```
"Cryptocurrency adoption trends in Generation Z"
```

**Example Output:**
- 34% of Gen Z have invested in crypto
- Top concerns: Security (45%), Volatility (38%), Complexity (17%)
- Preferred platforms: Mobile apps (67%), Web (28%), Desktop (5%)
- Trust factors: Regulation, Brand reputation, User reviews

---

## 🔧 Integration in Your App

### API Route: `/api/sokosumi`

```typescript
// List all agents
GET /api/sokosumi?action=list

// Get agent details
GET /api/sokosumi?action=details&agentId=cmd7w71941db46n13ryag4le9

// Hire an agent
POST /api/sokosumi?action=hire
Body: {
  agentId: "cmd7w71941db46n13ryag4le9",
  inputData: { productUrl: "https://amazon.de/dp/..." },
  walletAddress: "addr_test1..."
}

// Check job status
GET /api/sokosumi?action=status&jobId=job_123
```

### MIP-003 Flow

```
1. GET /input_schema   → Know what data to send
2. POST /start_job     → Begin processing
3. GET /status         → Poll until completed
4. Receive result      → Use in your app
```

---

## 💡 Tips for Best Results

1. **Product Reality Check**
   - Use full Amazon product URL with ASIN
   - Works best with products having 100+ reviews
   - English and German products supported

2. **Ask The Crowd**
   - Be specific about target demographic
   - Ask clear, simple questions
   - Include context for better accuracy

3. **Extended Audience Profiles**
   - Define audience clearly: "Millennials interested in sustainable fashion"
   - Specify markets: "India, USA, UK"
   - Allow 26-45 minutes for processing

---

## 🚀 Deploy Command

```cmd
cd C:\Users\VRamamurthy\Downloads\cardano-v30-sokosumi\cardano-life-agents-v2

REM Frontend only (Vertex AI already deployed)
gcloud builds submit --config=cloudbuild-v30.yaml --project=chennai-geniai
```

---

## 📱 Live Demo

After deployment, the Masumi tab shows:
- 🔍 Product Reality Check (4 Credits) - FEATURED
- 👥 Ask The Crowd (3 Credits)
- 📊 Extended Audience Profiles (41 Credits)
- 🌍 GWI Spark (3 Credits)
- 🤖 Cardano Life Agent (OUR AGENT - 1 Credit)

---

**Team: Agentic Architects**  
**Track 2: AI Agents on Cardano**  
**IBW Hackathon 2025**
