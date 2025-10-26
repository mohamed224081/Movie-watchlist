#!/usr/bin/env pwsh

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Movie Watchlist App - Startup Script" -ForegroundColor Cyan  
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Starting Backend Server..." -ForegroundColor Yellow
Write-Host ""

# Navigate to backend directory
Set-Location backend

# Check if node_modules exists
if (!(Test-Path "node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Green
    npm install
    Write-Host ""
}

# Check if .env exists
if (!(Test-Path ".env")) {
    Write-Host "WARNING: .env file not found!" -ForegroundColor Red
    Write-Host "Please copy .env.example to .env and add your OMDB API key" -ForegroundColor Yellow
    Write-Host "Get your API key from: http://www.omdbapi.com/apikey.aspx" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to continue anyway or Ctrl+C to exit"
}

Write-Host "Backend server starting on port 5000..." -ForegroundColor Green

# Start backend in new PowerShell window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "node server.js"

Write-Host ""
Write-Host "Waiting 3 seconds for backend to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

Write-Host "Starting Frontend React App..." -ForegroundColor Yellow
Write-Host ""

# Navigate to frontend directory  
Set-Location ../frontend

# Check if node_modules exists
if (!(Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Green
    npm install
    Write-Host ""
}

Write-Host "Frontend app will open in your browser at http://localhost:3000" -ForegroundColor Green
Write-Host ""

# Start frontend in new PowerShell window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm start"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Both servers are starting!" -ForegroundColor Cyan
Write-Host "   Backend:  http://localhost:5000" -ForegroundColor Green
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor Green  
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")