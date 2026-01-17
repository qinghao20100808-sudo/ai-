@echo off
setlocal enabledelayedexpansion

echo ==========================================
echo       Starting File2Voice Project
echo ==========================================

:: Check for Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not in PATH.
    echo Please install Python 3.10+ and try again.
    pause
    exit /b
)

:: Check for Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js and try again.
    pause
    exit /b
)

echo.
echo [1/2] Launching Backend Server...
start "File2Voice Backend" cmd /k "call backend\start_backend.bat"

echo.
echo [2/2] Launching Frontend Development Server...
start "File2Voice Frontend" cmd /k "call file2voice\start_frontend.bat"

echo.
echo ==========================================
echo Services are starting in new windows.
echo.
echo Backend API: http://localhost:8000
echo Frontend UI: http://localhost:5173 (check frontend window for exact port)
echo.
echo You can close this window now, or keep it open.
echo ==========================================
pause
