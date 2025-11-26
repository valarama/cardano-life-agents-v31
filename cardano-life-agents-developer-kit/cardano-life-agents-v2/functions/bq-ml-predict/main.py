import functions_framework
from google.cloud import bigquery
import json
import os

PROJECT_ID = os.environ.get('PROJECT_ID', 'chennai-geniai')

@functions_framework.http
def predict(request):
    """HTTP Cloud Function for BigQuery ML predictions."""
    
    # Handle CORS
    if request.method == 'OPTIONS':
        headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '3600'
        }
        return ('', 204, headers)

    headers = {'Access-Control-Allow-Origin': '*'}

    try:
        request_json = request.get_json(silent=True)
        
        if not request_json:
            return (json.dumps({'error': 'No data provided'}), 400, headers)

        agent_id = request_json.get('agentId', '')
        context = request_json.get('context', '')
        prediction_type = request_json.get('type', 'action')

        client = bigquery.Client(project=PROJECT_ID)

        if prediction_type == 'action':
            # Predict next best action for agent
            # In production, this would use a trained BQML model
            
            # Demo predictions based on context
            predictions = []
            
            context_lower = context.lower()
            
            if 'dao' in context_lower or 'vote' in context_lower:
                predictions = [
                    {'action': 'analyze_proposal', 'confidence': 0.85},
                    {'action': 'delegate_vote', 'confidence': 0.72},
                    {'action': 'notify_deadline', 'confidence': 0.65}
                ]
            elif 'defi' in context_lower or 'swap' in context_lower or 'trade' in context_lower:
                predictions = [
                    {'action': 'check_liquidity', 'confidence': 0.88},
                    {'action': 'compare_dex', 'confidence': 0.75},
                    {'action': 'estimate_slippage', 'confidence': 0.68}
                ]
            elif 'stake' in context_lower or 'reward' in context_lower:
                predictions = [
                    {'action': 'optimize_stake', 'confidence': 0.82},
                    {'action': 'compare_pools', 'confidence': 0.78},
                    {'action': 'calculate_apy', 'confidence': 0.71}
                ]
            else:
                predictions = [
                    {'action': 'general_assist', 'confidence': 0.90},
                    {'action': 'gather_info', 'confidence': 0.75},
                    {'action': 'suggest_service', 'confidence': 0.60}
                ]

            return (json.dumps({
                'agentId': agent_id,
                'predictions': predictions,
                'context': context[:100],
                'type': prediction_type
            }), 200, headers)

        elif prediction_type == 'sentiment':
            # Sentiment analysis for user input
            # Demo implementation
            sentiment_score = 0.7  # Positive
            if any(word in context.lower() for word in ['bad', 'wrong', 'error', 'fail', 'problem']):
                sentiment_score = 0.3
            elif any(word in context.lower() for word in ['great', 'good', 'thanks', 'perfect', 'excellent']):
                sentiment_score = 0.9

            return (json.dumps({
                'agentId': agent_id,
                'sentiment': sentiment_score,
                'label': 'positive' if sentiment_score > 0.5 else 'negative',
                'context': context[:100]
            }), 200, headers)

        else:
            return (json.dumps({'error': 'Invalid prediction type'}), 400, headers)

    except Exception as e:
        print(f"Error: {str(e)}")
        return (json.dumps({'error': str(e)}), 500, headers)
