@echo off
setlocal enabledelayedexpansion
title Push to GitHub - Market Intelligence Terminal
cd /d "%~dp0"

echo ========================================================
echo   PUSH PERSONAL MARKET INTELLIGENCE TERMINAL TO GITHUB
echo ========================================================
echo.

:: Check if git is installed
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in PATH.
    echo Please install Git from https://git-scm.com/ or use the Web Upload method in GITHUB_GUIDE.md.
    pause
    exit /b
)

:: Prompt for GitHub Repository URL
set /p REPO_URL="Enter your GitHub Repository URL (e.g. https://github.com/user/repo.git): "

if "%REPO_URL%"=="" (
    echo [ERROR] Repository URL cannot be empty.
    pause
    exit /b
)

echo.
echo [1/5] Initializing Git repository...
if not exist ".git" (
    git init
)

echo.
echo [2/5] Staging files...
git add .

echo.
echo [3/5] Creating initial commit...
git commit -m "feat: initial release of personal market intelligence terminal"

echo.
echo [4/5] Setting default branch to main...
git branch -M main

echo.
echo [5/5] Configuring remote and pushing...
git remote remove origin >nul 2>nul
git remote add origin %REPO_URL%

echo Pushing to GitHub...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================================
    echo   SUCCESS! All files uploaded to GitHub.
    echo ========================================================
    echo Tip: Enable GitHub Pages in your repo Settings -> Pages to get a live URL!
) else (
    echo.
    echo [NOTE] If push was rejected, check your GitHub authentication or repository URL.
)

pause
