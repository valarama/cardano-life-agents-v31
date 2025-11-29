@echo off
REM ═══════════════════════════════════════════════════════════════════
REM CARDANO LIFE AGENTS V3 - COMPLETE DEPLOYMENT SCRIPT
REM Deploys: Frontend + Vertex AI Function + All Components
REM ═══════════════════════════════════════════════════════════════════

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║  CARDANO LIFE AGENTS V3 - SUPER GUIDE EDITION                ║
echo ║  Complete Deployment Script                                   ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.

REM Set project
set PROJECT_ID=chennai-geniai
set REGION=asia-south1

echo [1/4] Setting GCP Project...
gcloud config set project %PROJECT_ID%

echo.
echo ═══════════════════════════════════════════════════════════════
echo [2/4] Deploying Vertex AI Function (Gemini 2.0 + RAG)...
echo ═══════════════════════════════════════════════════════════════
cd functions\vertex-ai-agent
gcloud functions deploy vertex-ai-agent ^
  --gen2 ^
  --runtime=python311 ^
  --region=%REGION% ^
  --trigger-http ^
  --allow-unauthenticated ^
  --memory=512MB ^
  --timeout=60s ^
  --entry-point=generate ^
  --set-env-vars=PROJECT_ID=%PROJECT_ID%,LOCATION=%REGION%,VERTEX_LOCATION=us-central1

if %ERRORLEVEL% NEQ 0 (
    echo WARNING: Vertex AI function deployment had issues, continuing...
)

echo.
echo ═══════════════════════════════════════════════════════════════
echo [3/4] Deploying Frontend to Cloud Run...
echo ═══════════════════════════════════════════════════════════════
cd ..\..\frontend
gcloud run deploy cardano-life-agents-v3 ^
  --source=. ^
  --region=%REGION% ^
  --allow-unauthenticated ^
  --memory=1Gi ^
  --cpu=1 ^
  --min-instances=0 ^
  --max-instances=10

if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Frontend deployment failed!
    exit /b 1
)

echo.
echo ═══════════════════════════════════════════════════════════════
echo [4/4] Setting IAM Permissions...
echo ═══════════════════════════════════════════════════════════════
gcloud functions add-invoker-policy-binding vertex-ai-agent ^
  --region=%REGION% ^
  --member="allUsers"

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║  ✅ DEPLOYMENT COMPLETE!                                      ║
echo ╠═══════════════════════════════════════════════════════════════╣
echo ║                                                               ║
echo ║  🌐 Frontend URL:                                             ║
echo ║  https://cardano-life-agents-v3-372848468363.asia-south1.run.app
echo ║                                                               ║
echo ║  🤖 Vertex AI Function:                                       ║
echo ║  https://%REGION%-%PROJECT_ID%.cloudfunctions.net/vertex-ai-agent
echo ║                                                               ║
echo ║  📚 Features Deployed:                                        ║
echo ║  - Super Guide with 7 Workshops                               ║
echo ║  - Embedded YouTube Videos                                    ║
echo ║  - Use Case Mapping Table                                     ║
echo ║  - Real Gemini AI Code Generation                             ║
echo ║  - DeFi/DAO Analysis with AI                                  ║
echo ║  - RAG Knowledge Base                                         ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.

pause
