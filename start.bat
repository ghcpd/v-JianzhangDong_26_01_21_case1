@echo off
setlocal
cd /d %~dp0

where npm >nul 2>nul
if %errorlevel% neq 0 (
  echo Node.js and npm are required but not found in PATH.
  echo Install from https://nodejs.org/ and retry.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing dependencies...
  npm install
)

echo Starting dev server and opening your browser...
npm run dev -- --open
