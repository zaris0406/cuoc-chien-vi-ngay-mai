@echo off
setlocal
where node.exe >nul 2>&1
if errorlevel 1 (
  echo Can cai Node.js LTS tu https://nodejs.org/ roi mo lai.
  pause
  exit /b 1
)
node.exe "%~dp0live-studio.cjs"
if errorlevel 1 pause
