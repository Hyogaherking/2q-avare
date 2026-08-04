@echo off
title Instalar Claude Code e abrir o projeto
cd /d "%~dp0"
echo.
echo ==========================================================
echo   Claude Code - instalacao e abertura do projeto
echo ==========================================================
echo.

where claude >nul 2>nul
if errorlevel 1 goto instalar
echo [OK] Claude Code ja esta instalado:
claude --version
goto abrir

:instalar
echo [1/2] Instalando o Claude Code...
echo       Script oficial da Anthropic: https://claude.ai/install.ps1
echo.
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://claude.ai/install.ps1 ^| iex"
echo.
where claude >nul 2>nul
if errorlevel 1 (
  echo [!] O comando claude ainda nao esta disponivel nesta janela.
  echo     Isso e normal: feche esta janela, abra de novo e rode este arquivo mais uma vez.
  echo.
  pause
  exit /b 1
)

:abrir
echo.
echo [2/2] Abrindo o Claude Code nesta pasta...
echo.
echo     Na primeira vez ele abre o navegador para o login.
echo     E necessaria uma conta Pro, Max, Team ou Enterprise.
echo.
echo     O arquivo CLAUDE.md nesta pasta ja explica o projeto para ele.
echo.
claude
pause
