#!/bin/bash
# Test Vertex AI Function for Real Gemini Responses

echo "========================================"
echo "Testing Vertex AI Function"
echo "========================================"

VERTEX_URL="https://asia-south1-chennai-geniai.cloudfunctions.net/vertex-ai-agent"

echo ""
echo "1. Testing DeFi Analysis Mode..."
echo "----------------------------------------"
curl -s -X POST "$VERTEX_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Analyze Minswap for investment",
    "intent": "defi",
    "mode": "defi",
    "context": {"balance": "10000", "protocol": "Minswap"}
  }' | jq '.model, .response[:200]'

echo ""
echo "2. Testing DAO Analysis Mode..."
echo "----------------------------------------"
curl -s -X POST "$VERTEX_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "Analyze CIP-1694 governance proposal",
    "intent": "dao",
    "mode": "dao",
    "context": {"balance": "10000", "proposal": "CIP-1694"}
  }' | jq '.model, .response[:200]'

echo ""
echo "3. Testing Chat Mode..."
echo "----------------------------------------"
curl -s -X POST "$VERTEX_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What is the best staking strategy?",
    "intent": "general",
    "mode": "chat",
    "context": {"balance": "10000"}
  }' | jq '.model, .response[:200]'

echo ""
echo "========================================"
echo "If you see 'gemini-2.0-flash-001' as model,"
echo "Vertex AI is working correctly!"
echo "========================================"
