@echo off
REM ============================================================
REM Cardano Life Agents - GCP Diagnostic Script
REM Checks if all required APIs and permissions are enabled
REM ============================================================

echo.
echo ============================================================
echo  GCP DIAGNOSTIC CHECK
echo ============================================================
echo.

set PROJECT_ID=chennai-geniai

echo [1] Checking current project...
gcloud config get-value project
echo.

echo [2] Checking if Vertex AI API is enabled...
gcloud services list --enabled --filter="name:aiplatform.googleapis.com" --project=%PROJECT_ID%
echo.

echo [3] Checking if Cloud Functions API is enabled...
gcloud services list --enabled --filter="name:cloudfunctions.googleapis.com" --project=%PROJECT_ID%
echo.

echo [4] Checking Cloud Functions service account permissions...
echo The service account needs Vertex AI User role
gcloud projects get-iam-policy %PROJECT_ID% --format="table(bindings.role,bindings.members)" | findstr "vertex\|aiplatform"
echo.

echo [5] Checking deployed function status...
gcloud functions describe vertex-ai-agent --region=asia-south1 --format="value(state,serviceConfig.uri)"
echo.

echo [6] Testing Vertex AI directly (requires gcloud auth)...
echo Sending test request to Gemini...
curl -X POST "https://us-central1-aiplatform.googleapis.com/v1/projects/%PROJECT_ID%/locations/us-central1/publishers/google/models/gemini-1.5-flash:generateContent" ^
  -H "Authorization: Bearer $(gcloud auth print-access-token)" ^
  -H "Content-Type: application/json" ^
  -d "{\"contents\":[{\"parts\":[{\"text\":\"Say hello\"}]}]}"

echo.
echo ============================================================
echo  REQUIRED FIXES IF FAILING:
echo ============================================================
echo.
echo 1. Enable Vertex AI API:
echo    gcloud services enable aiplatform.googleapis.com --project=%PROJECT_ID%
echo.
echo 2. Grant Vertex AI permissions to Cloud Functions service account:
echo    gcloud projects add-iam-policy-binding %PROJECT_ID% ^
echo      --member="serviceAccount:%PROJECT_ID%@appspot.gserviceaccount.com" ^
echo      --role="roles/aiplatform.user"
echo.
echo 3. Grant Vertex AI permissions to default compute service account:
echo    gcloud projects add-iam-policy-binding %PROJECT_ID% ^
echo      --member="serviceAccount:372848468363-compute@developer.gserviceaccount.com" ^
echo      --role="roles/aiplatform.user"
echo.
echo ============================================================
pause
