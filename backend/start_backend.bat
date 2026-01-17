@echo off
echo Starting Backend...
cd /d "%~dp0"

if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
    if errorlevel 1 (
        echo Failed to create virtual environment.
        pause
        exit /b
    )
)

call venv\Scripts\activate
if errorlevel 1 (
    echo Failed to activate virtual environment.
    pause
    exit /b
)

echo Installing dependencies...
pip install -r requirements.txt
if errorlevel 1 (
    echo Failed to install dependencies.
    pause
    exit /b
)

echo Starting Uvicorn server...
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

if errorlevel 1 (
    echo Server exited with error.
    pause
)
