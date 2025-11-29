"""
Cardano Life Agents - Dialogflow Webhook (CCAI Integration)
Track 2: AI Agents on Cardano | IBW 2025
Team: Agentic Architects

This webhook handles Dialogflow CX/ES fulfillment requests
and integrates with BigQuery for analytics.
"""

import functions_framework
from flask import jsonify
import json
import uuid
from datetime import datetime
from google.cloud import bigquery

# Initialize BigQuery client
bq_client = bigquery.Client()

# Constants
PROJECT_ID = "chennai-geniai"
DATASET_ID = "cardano_agents"
TABLE_INTERACTIONS = f"{PROJECT_ID}.{DATASET_ID}.agent_interactions"
TABLE_SUPPORT = f"{PROJECT_ID}.{DATASET_ID}.support_conversations"


def log_to_bigquery(table_id: str, row_data: dict):
    """Insert a row into BigQuery table"""
    try:
        errors = bq_client.insert_rows_json(table_id, [row_data])
        if errors:
            print(f"BigQuery insert errors: {errors}")
    except Exception as e:
        print(f"BigQuery error: {e}")


def get_defi_response(protocol: str = None) -> str:
    """Generate DeFi-specific response"""
    protocols = {
        "minswap": {
            "name": "Minswap",
            "tvl": "$45.2M",
            "apy": "8-15%",
            "recommendation": "Good for liquidity provision with ADA/stablecoin pairs"
        },
        "sundaeswap": {
            "name": "SundaeSwap", 
            "tvl": "$12.8M",
            "apy": "5-12%",
            "recommendation": "Community-driven DEX with governance token rewards"
        },
        "liqwid": {
            "name": "Liqwid Finance",
            "tvl": "$28.5M",
            "apy": "4-8%",
            "recommendation": "Best for lending/borrowing with competitive rates"
        }
    }
    
    if protocol and protocol.lower() in protocols:
        p = protocols[protocol.lower()]
        return f"**{p['name']} Analysis:**\n\n" \
               f"📊 TVL: {p['tvl']}\n" \
               f"📈 APY Range: {p['apy']}\n" \
               f"💡 Recommendation: {p['recommendation']}\n\n" \
               f"Go to our DeFi tab for detailed AI analysis!"
    
    return "I can analyze any Cardano DeFi protocol. Which one interests you?\n\n" \
           "• Minswap (DEX)\n• SundaeSwap (DEX)\n• Liqwid (Lending)\n• Optim (Yield)\n• Indigo (Synthetics)"


def get_governance_response(proposal: str = None) -> str:
    """Generate governance-specific response"""
    proposals = {
        "CIP-1694": {
            "title": "Voltaire Governance",
            "status": "Active",
            "votes": "2.4M ADA",
            "recommendation": "YES - Essential for decentralized governance"
        },
        "CIP-95": {
            "title": "Web3 Wallet Standards",
            "status": "Active", 
            "votes": "890K ADA",
            "recommendation": "YES - Improves wallet interoperability"
        },
        "CIP-68": {
            "title": "NFT Metadata Standard",
            "status": "Passed",
            "votes": "1.8M ADA",
            "recommendation": "Already passed - Great for NFT ecosystem"
        }
    }
    
    if proposal and proposal.upper() in proposals:
        p = proposals[proposal.upper()]
        return f"**{proposal.upper()}: {p['title']}**\n\n" \
               f"🗳️ Status: {p['status']}\n" \
               f"📊 Votes: {p['votes']}\n" \
               f"🤖 AI Recommendation: {p['recommendation']}\n\n" \
               f"Go to DAO tab for full analysis and voting!"
    
    return "I can analyze any Cardano governance proposal.\n\n" \
           "**Active Proposals:**\n" \
           "• CIP-1694 - Voltaire Governance\n" \
           "• CIP-95 - Web3 Wallet Standards\n\n" \
           "Which one would you like me to analyze?"


def get_code_response(contract_type: str = None) -> str:
    """Generate code generation response"""
    templates = {
        "token_minting": "Token Minting - Create your own Cardano native token",
        "nft_collection": "NFT Collection - Mint NFTs with metadata",
        "vesting": "Vesting Contract - Time-locked token distribution",
        "escrow": "Escrow Service - Secure peer-to-peer transactions",
        "staking": "Staking Rewards - Create a staking pool",
        "dex": "DEX Liquidity - Automated market maker",
        "dao": "Governance DAO - On-chain voting system",
        "oracle": "Oracle Feed - External data provider"
    }
    
    if contract_type and contract_type.lower() in templates:
        return f"I'll help you create a **{templates[contract_type.lower()]}** contract!\n\n" \
               f"Go to **Builder Tab** → Select '{contract_type.replace('_', ' ').title()}' → Configure parameters → Generate!\n\n" \
               f"Our AI generates production-ready Aiken code that you can deploy to testnet."
    
    return "I can generate these smart contract types:\n\n" + \
           "\n".join([f"• {v}" for v in templates.values()]) + \
           "\n\nWhich one do you need?"


@functions_framework.http
def dialogflow_webhook(request):
    """
    Dialogflow Fulfillment Webhook
    Handles intent fulfillment and logs to BigQuery
    """
    
    # Parse request
    req = request.get_json(silent=True, force=True)
    
    # Extract Dialogflow parameters
    query_result = req.get("queryResult", {})
    intent_name = query_result.get("intent", {}).get("displayName", "unknown")
    query_text = query_result.get("queryText", "")
    parameters = query_result.get("parameters", {})
    session = req.get("session", "")
    confidence = query_result.get("intentDetectionConfidence", 0)
    
    # Generate session ID
    session_id = session.split("/")[-1] if session else str(uuid.uuid4())[:8]
    conversation_id = f"conv_{uuid.uuid4().hex[:12]}"
    
    # Default response
    response_text = "I'm here to help with Cardano DeFi, governance, and smart contracts!"
    
    # Intent-specific handling
    if intent_name == "defi.explain" or intent_name == "defi.strategy":
        protocol = parameters.get("defi_protocol", "")
        response_text = get_defi_response(protocol)
        
    elif intent_name == "governance.explain" or intent_name == "governance.vote":
        proposal = parameters.get("proposal_id", "")
        response_text = get_governance_response(proposal)
        
    elif intent_name == "code.generate":
        contract_type = parameters.get("contract_type", "")
        response_text = get_code_response(contract_type)
        
    elif intent_name == "wallet.connect":
        wallet_type = parameters.get("wallet_type", "")
        if wallet_type:
            response_text = f"To connect {wallet_type.title()} wallet:\n\n" \
                          f"1. Make sure {wallet_type.title()} extension is installed\n" \
                          f"2. Click 'Connect Wallet' on our app\n" \
                          f"3. Select {wallet_type.title()} from the list\n" \
                          f"4. Approve the connection in your wallet\n\n" \
                          f"Need help with anything else?"
    
    elif intent_name == "support.human":
        response_text = "I'll connect you with our support team.\n\n" \
                       "📧 Email: support@cardanolifeagents.com\n" \
                       "💬 Discord: discord.gg/cardanolife\n" \
                       "🐦 Twitter: @CardanoLifeAI\n\n" \
                       "A team member will respond within 24 hours!"
    
    # Log to BigQuery
    support_row = {
        "conversation_id": conversation_id,
        "session_id": session_id,
        "wallet_address": parameters.get("wallet_address", "unknown"),
        "dialogflow_session": session,
        "detected_intent": intent_name,
        "intent_confidence": confidence,
        "user_message": query_text,
        "agent_response": response_text[:1000],  # Truncate if too long
        "sentiment": "neutral",
        "escalated_to_human": intent_name == "support.human",
        "escalation_reason": "User requested" if intent_name == "support.human" else None,
        "resolution_status": "resolved" if intent_name != "support.human" else "escalated",
        "created_at": datetime.utcnow().isoformat()
    }
    
    log_to_bigquery(TABLE_SUPPORT, support_row)
    
    # Return Dialogflow response
    return jsonify({
        "fulfillmentResponse": {
            "messages": [
                {
                    "text": {
                        "text": [response_text]
                    }
                }
            ]
        },
        "sessionInfo": {
            "parameters": {
                "conversation_id": conversation_id,
                "intent_handled": intent_name
            }
        }
    })


@functions_framework.http
def log_interaction(request):
    """
    Endpoint to log agent interactions to BigQuery
    Called from frontend after each AI query
    """
    
    req = request.get_json(silent=True, force=True)
    
    interaction_row = {
        "interaction_id": f"int_{uuid.uuid4().hex[:12]}",
        "session_id": req.get("session_id", str(uuid.uuid4())[:8]),
        "wallet_address": req.get("wallet_address", "unknown"),
        "query_text": req.get("query", "")[:500],
        "response_text": req.get("response", "")[:2000],
        "intent_detected": req.get("intent", "chat"),
        "confidence_score": req.get("confidence", 0.9),
        "agent_type": req.get("agent_type", "primary"),
        "agent_mode": req.get("mode", "single"),
        "collaborating_agents": req.get("collaborating_agents", []),
        "request_timestamp": req.get("request_time", datetime.utcnow().isoformat()),
        "response_timestamp": datetime.utcnow().isoformat(),
        "latency_ms": req.get("latency_ms", 0),
        "query_cost_ada": req.get("cost_ada", 0.1),
        "payment_status": req.get("payment_status", "completed"),
        "masumi_transaction_id": req.get("masumi_tx_id"),
        "source_tab": req.get("source_tab", "chat"),
        "user_satisfaction": req.get("satisfaction"),
        "created_at": datetime.utcnow().isoformat()
    }
    
    log_to_bigquery(TABLE_INTERACTIONS, interaction_row)
    
    return jsonify({
        "status": "logged",
        "interaction_id": interaction_row["interaction_id"]
    })
