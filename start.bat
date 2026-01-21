@echo off
REM ============================================
REM Home Inventory Tracker - Startup Script
REM ============================================
REM 
REM This script will:
REM 1. Check if Node.js is installed
REM 2. Install dependencies if needed
REM 3. Start the development server
REM 4. Automatically open the browser
REM
REM ============================================

echo.
echo ============================================
echo   Home Inventory Tracker
echo   Starting Application...
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from https://nodejs.org/
    echo Download the LTS version and run the installer.
    echo.
    pause
    exit /b 1
)

echo [1/3] Checking Node.js version...
node --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo [2/3] Installing dependencies...
    echo This may take a few minutes on first run...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo ERROR: Failed to install dependencies!
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
) else (
    echo [2/3] Dependencies already installed.
    echo.
)

echo [3/3] Starting development server...
echo.
echo The application will open automatically in your browser.
echo If it doesn't open, navigate to: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server.
echo.
echo ============================================
echo.

REM Start the development server
call npm run dev
