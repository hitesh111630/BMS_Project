@echo off
echo Starting BMS Dashboard...
echo.

echo Starting FastAPI Backend...
start "BMS Backend" cmd /k "python -m uvicorn bms_api:app --reload --port 8000"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting React Frontend...
cd bms-dashboard
start "BMS Frontend" cmd /k "npm run dev"

echo.
echo BMS Dashboard is starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
echo API Docs: http://localhost:8000/docs
echo.
echo Press any key to close this window...
pause > nul
