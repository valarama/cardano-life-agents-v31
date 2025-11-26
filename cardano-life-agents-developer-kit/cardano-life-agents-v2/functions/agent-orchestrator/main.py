import functions_framework
from google.cloud import bigquery
import json
import os
from datetime import datetime

PROJECT_ID = os.environ.get('PROJECT_ID', 'chennai-geniai')

@functions_framework.http
def orchestrate(request):
    """HTTP Cloud Function for agent orchestration."""
    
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

        action = request_json.get('action', 'create')
        wallet_address = request_json.get('walletAddress', '')

        client = bigquery.Client(project=PROJECT_ID)
        dataset_id = 'cardano_agents'

        if action == 'create':
            agent_id = f"agent_{int(datetime.now().timestamp() * 1000)}"
            
            # Insert into BigQuery
            query = f"""
                INSERT INTO `{PROJECT_ID}.{dataset_id}.agents`
                (agent_id, wallet_address, created_at, status, total_interactions, total_earnings)
                VALUES
                (@agentId, @walletAddress, CURRENT_TIMESTAMP(), 'active', 0, 0.0)
            """
            
            job_config = bigquery.QueryJobConfig(
                query_parameters=[
                    bigquery.ScalarQueryParameter("agentId", "STRING", agent_id),
                    bigquery.ScalarQueryParameter("walletAddress", "STRING", wallet_address)
                ]
            )
            
            try:
                client.query(query, job_config=job_config).result()
            except Exception as bq_error:
                print(f"BigQuery insert error (non-fatal): {bq_error}")

            return (json.dumps({
                'agentId': agent_id,
                'walletAddress': wallet_address,
                'status': 'active',
                'totalInteractions': 0,
                'totalEarnings': 0,
                'createdAt': datetime.now().isoformat()
            }), 200, headers)

        elif action == 'get':
            query = f"""
                SELECT * FROM `{PROJECT_ID}.{dataset_id}.agents`
                WHERE wallet_address = @walletAddress
                LIMIT 1
            """
            
            job_config = bigquery.QueryJobConfig(
                query_parameters=[
                    bigquery.ScalarQueryParameter("walletAddress", "STRING", wallet_address)
                ]
            )
            
            results = client.query(query, job_config=job_config).result()
            rows = list(results)
            
            if rows:
                row = rows[0]
                return (json.dumps({
                    'agentId': row.agent_id,
                    'walletAddress': row.wallet_address,
                    'status': row.status,
                    'totalInteractions': row.total_interactions or 0,
                    'totalEarnings': float(row.total_earnings or 0)
                }), 200, headers)
            else:
                return (json.dumps({'error': 'Agent not found'}), 404, headers)

        elif action == 'update_interaction':
            agent_id = request_json.get('agentId', '')
            
            query = f"""
                UPDATE `{PROJECT_ID}.{dataset_id}.agents`
                SET total_interactions = total_interactions + 1,
                    last_activity = CURRENT_TIMESTAMP()
                WHERE agent_id = @agentId
            """
            
            job_config = bigquery.QueryJobConfig(
                query_parameters=[
                    bigquery.ScalarQueryParameter("agentId", "STRING", agent_id)
                ]
            )
            
            client.query(query, job_config=job_config).result()
            
            return (json.dumps({'status': 'updated', 'agentId': agent_id}), 200, headers)

        else:
            return (json.dumps({'error': 'Invalid action'}), 400, headers)

    except Exception as e:
        print(f"Error: {str(e)}")
        return (json.dumps({'error': str(e)}), 500, headers)
