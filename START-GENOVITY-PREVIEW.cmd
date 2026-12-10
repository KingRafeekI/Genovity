@echo off
setlocal
cd /d "%~dp0"
title Genovity - Local Preview

echo.
echo ==========================================
echo   GENOVITY WEBSITE - LOCAL PREVIEW
echo ==========================================
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo ERROR: Git is not installed or not on PATH.
  echo Install Git for Windows, then run this file again.
  pause
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or not on PATH.
  echo Install Node.js 22 or newer, then run this file again.
  pause
  exit /b 1
)

echo [1/3] Syncing latest version from GitHub...
git pull --ff-only origin main
if errorlevel 1 (
  echo.
  echo Could not fast-forward your local copy.
  echo No local files were overwritten.
  echo Your folder may contain uncommitted changes or a separate local commit.
  echo Use a fresh clone of the repository if you want a clean preview copy.
  pause
  exit /b 1
)

echo.
echo [2/3] Checking project dependencies...
call npm install --no-audit --no-fund
if errorlevel 1 (
  echo.
  echo Dependency installation failed. Check the npm output above.
  pause
  exit /b 1
)

echo.
echo [3/3] Starting the preview server...
echo The browser will open at http://localhost:3000
echo Keep the server window open while previewing the website.
echo Close that window or press Ctrl+C there to stop the server.
start "Genovity Preview Server" cmd /k "cd /d ""%~dp0"" && npm run dev"
timeout /t 5 /nobreak >nul
start "" "http://localhost:3000"
exit /b 0
