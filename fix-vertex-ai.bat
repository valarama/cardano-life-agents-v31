@echo off
REM ============================================================
REM Cardano Life Agents - Quick Fix Script
REM Enables all required APIs and grants permissions
REM ============================================================

echo.
echo ============================================================
echo  ENABLING VERTEX AI FOR CARDANO LIFE AGENTS
echo ============================================================
echo.

set PROJECT_ID=chennai-geniai

echo [1/5] Setting project...
gcloud config set project %PROJECT_ID%

echo.
echo [2/5] Enabling Vertex AI API...
gcloud services enable aiplatform.googleapis.com --project=%PROJECT_ID%

echo.
echo [3/5] Enabling Cloud Functions API...
gcloud services enable cloudfunctions.googleapis.com --project=%PROJECT_ID%

echo.
echo [4/5] Granting Vertex AI User role to App Engine service account...
gcloud projects add-iam-policy-binding %PROJECT_ID% ^
  --member="serviceAccount:%PROJECT_ID%@appspot.gserviceaccount.com" ^
  --role="roles/aiplatform.user"

echo.
echo [5/5] Granting Vertex AI User role to Compute Engine service account...
gcloud projects add-iam-policy-binding %PROJECT_ID% ^
  --member="serviceAccount:372848468363-compute@developer.gserviceaccount.com" ^
  --role="roles/aiplatform.user"

echo.
echo ============================================================
echo  NOW REDEPLOY THE VERTEX AI FUNCTION:
echo ============================================================
echo.
echo cd functions\vertex-ai-agent
echo gcloud functions deploy vertex-ai-agent --gen2 --runtime=python311 --region=asia-south1 --trigger-http --allow-unauthenticated --memory=512MB --timeout=60s --entry-point=generate --set-env-vars=PROJECT_ID=%PROJECT_ID%,VERTEX_LOCATION=us-central1
echo.
echo ============================================================
pause
