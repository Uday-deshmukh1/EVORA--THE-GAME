@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js, then run this file again.
  pause
  exit /b 1
)
start "EVORA local game server" /min cmd /k "node scripts\serve.mjs"
timeout /t 2 /nobreak >nul
start "" "http://localhost:4173"
