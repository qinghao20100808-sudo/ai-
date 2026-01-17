@echo off
echo Starting Frontend...
cd /d "%~dp0"

if not exist node_modules (
    echo Installing npm dependencies...
    call npm install
    if errorlevel 1 (
        echo Failed to install dependencies.
        pause
        exit /b
    )
) else (
    echo Node modules found, skipping install...
)

echo Starting Vite server...
npm run dev

if errorlevel 1 (
    echo Server exited with error.
    pause
)
