@echo off
echo.
echo ========================================
echo   Movie Watchlist App - Startup Script
echo ========================================
echo.

echo Starting Backend Server...
echo.
cd backend

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing backend dependencies...
    npm install
    echo.
)

REM Check if .env exists
if not exist ".env" (
    echo WARNING: .env file not found!
    echo Please copy .env.example to .env and add your OMDB API key
    echo Get your API key from: http://www.omdbapi.com/apikey.aspx
    echo.
    pause
    exit /b 1
)

echo Backend server starting on port 5000...
start "Backend Server" cmd /k "node server.js"

echo.
echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul

echo Starting Frontend React App...
echo.
cd ../frontend

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing frontend dependencies...
    npm install
    echo.
)

echo Frontend app will open in your browser at http://localhost:3000
echo.
start "Frontend App" cmd /k "npm start"

echo.
echo ========================================
echo   Both servers are starting!
echo   Backend:  http://localhost:5000
echo   Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to continue...
pause >nul