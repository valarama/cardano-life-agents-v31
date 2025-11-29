@echo off
REM ================================================
REM CARDANO LIFE AGENTS - HACKATHON DEPLOYMENT
REM Track 2: AI Agents on Cardano
REM Team: Agentic Architects
REM Version: v29 (Nov 29, 2025)
REM ================================================

echo.
echo ========================================
echo  CARDANO HACKATHON ASIA 2025 - IBW
echo  Track 2: AI Agents Deployment
echo  Team: Agentic Architects
echo ========================================
echo.

REM Set project
set PROJECT_ID=chennai-geniai
set REGION=asia-south1

echo [1/5] Setting GCP Project...
gcloud config set project %PROJECT_ID%

echo.
echo [2/5] Creating Artifact Registry (if needed)...
gcloud artifacts repositories create cardano-agents ^
    --repository-format=docker ^
    --location=%REGION% ^
    --description="Cardano Life Agents Docker Images" 2>nul
echo       (Repository may already exist - OK)

echo.
echo ========================================
echo  SELECT DEPLOYMENT METHOD:
echo ========================================
echo  1. Quick Deploy (Cloud Run source)
echo  2. Full Build (Cloud Build + Registry)
echo  3. Frontend Only
echo  4. Vertex AI Function Only
echo  5. Exit
echo ========================================
echo.

set /p CHOICE="Enter choice (1-5): "

if "%CHOICE%"=="1" goto QUICK_DEPLOY
if "%CHOICE%"=="2" goto FULL_BUILD
if "%CHOICE%"=="3" goto FRONTEND_ONLY
if "%CHOICE%"=="4" goto VERTEX_ONLY
if "%CHOICE%"=="5" goto END

:QUICK_DEPLOY
echo.
echo [3/5] Quick Deploy - Frontend to Cloud Run...
cd frontend
gcloud run deploy cardano-life-agents-v3 ^
    --source=. ^
    --region=%REGION% ^
    --allow-unauthenticated ^
    --memory=1Gi ^
    --set-env-vars="NEXT_PUBLIC_VERSION=hackathon-v29-nov-2025"
cd ..
goto SHOW_URLS

:FULL_BUILD
echo.
echo [3/5] Full Build using Cloud Build...
gcloud builds submit --config=cloudbuild-hackathon.yaml --project=%PROJECT_ID%
goto SHOW_URLS

:FRONTEND_ONLY
echo.
echo [3/5] Building Frontend Only...
cd frontend
gcloud builds submit --tag asia-south1-docker.pkg.dev/%PROJECT_ID%/cardano-agents/frontend:hackathon-v29
echo.
echo [4/5] Deploying to Cloud Run...
gcloud run deploy cardano-life-agents-v3 ^
    --image=asia-south1-docker.pkg.dev/%PROJECT_ID%/cardano-agents/frontend:hackathon-v29 ^
    --region=%REGION% ^
    --allow-unauthenticated ^
    --memory=1Gi
cd ..
goto SHOW_URLS

:VERTEX_ONLY
echo.
echo [3/5] Deploying Vertex AI Function...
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
    --set-env-vars=PROJECT_ID=%PROJECT_ID%,VERTEX_LOCATION=us-central1
cd ..\..
goto SHOW_URLS

:SHOW_URLS
echo.
echo ========================================
echo  DEPLOYMENT COMPLETE!
echo ========================================
echo.
echo  Frontend URL:
echo  https://cardano-life-agents-v3-372848468363.asia-south1.run.app
echo.
echo  Vertex AI Function:
echo  https://%REGION%-%PROJECT_ID%.cloudfunctions.net/vertex-ai-agent
echo.
echo  Dashboard:
echo  https://cardano-life-agents-v3-372848468363.asia-south1.run.app/dashboard
echo.
echo ========================================
echo  HACKATHON CHECKLIST:
echo  [x] Frontend deployed
echo  [x] Vertex AI ready
echo  [ ] Test wallet connection
echo  [ ] Test AI chat
echo  [ ] Test DeFi analysis
echo  [ ] Ready for demo!
echo ========================================
echo.

:END
echo.
echo Good luck at the hackathon! Team Agentic Architects
pause
