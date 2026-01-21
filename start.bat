@echo off
REM =============================================================================
REM Home Inventory Tracker - Startup Script
REM =============================================================================
REM 
REM This script starts the Home Inventory Tracker application.
REM It will:
REM   1. Check if Node.js is installed
REM   2. Install dependencies if node_modules doesn't exist
REM   3. Start the development server
REM   4. Automatically open the browser to view the application
REM
REM Usage: Double-click this file or run "start.bat" from command prompt
REM =============================================================================

echo.
echo ============================================================
echo   Home Inventory Tracker - Starting Application
echo ============================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Recommended version: 18.x or later
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if npm is available
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed or not in PATH.
    echo.
    echo Please reinstall Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Display npm version
echo [INFO] npm version:
npm --version
echo.

REM Navigate to the project directory (same as script location)
cd /d "%~dp0"
echo [INFO] Working directory: %CD%
echo.

REM Check if node_modules exists, if not install dependencies
if not exist "node_modules\" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Failed to install dependencies.
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed successfully!
    echo.
) else (
    echo [INFO] Dependencies already installed.
    echo.
)

REM Start the development server
echo [INFO] Starting development server on port 3001...
echo.
echo ============================================================
echo   The application will open in your default browser.
echo   
echo   If it doesn't open automatically, navigate to:
echo   http://localhost:3001
echo   
echo   Press Ctrl+C in this window to stop the server.
echo ============================================================
echo.

REM Set port to 3001 and start the React development server
set PORT=3001
npm start

REM If we get here, the server was stopped
echo.
echo [INFO] Server stopped.
pause
