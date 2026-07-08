@echo off
SETLOCAL EnableDelayedExpansion

:: Change directory to where this bat file is located
cd /d "%~dp0"

:: Check if Node is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [91m❌ Error: Node.js is not installed or not found in your PATH.[0m
    echo [93mPlease install Node.js (v20 or higher) to run BrainFuel.[0m
    echo Download it from: [36mhttps://nodejs.org/[0m
    exit /b 1
)

:: Execute launcher passing all arguments
node scripts\dev-check.js %*
