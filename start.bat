@echo off
title Personal Market Intelligence Terminal
cd /d "%~dp0"
echo ========================================================
echo   PERSONAL MARKET INTELLIGENCE TERMINAL (Extej Theme)
echo ========================================================
echo.
echo Launching your terminal in your default browser...
start http://localhost:8080
echo.
echo Starting Python HTTP server on port 8080...
python server.py
pause
