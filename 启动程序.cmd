@echo off
chcp 65001 >nul
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  py "%~dp0tools\serve_local.py"
) else (
  python "%~dp0tools\serve_local.py"
)
if errorlevel 1 pause
