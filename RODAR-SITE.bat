@echo off
title 2a Quadrangular Avare - Rodar o site
cd /d "%~dp0"
echo.
echo ==========================================================
echo   2a Igreja do Evangelho Quadrangular de Avare
echo   Rodando o site em modo desenvolvimento
echo ==========================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js nao encontrado nesta maquina.
  echo.
  echo     Baixe e instale a versao LTS em: https://nodejs.org
  echo     Depois feche esta janela e rode este arquivo de novo.
  echo.
  pause
  exit /b 1
)

echo [OK] Node.js encontrado:
node -v
echo.

if not exist "node_modules\vite" (
  echo [1/2] Instalando dependencias. Na primeira vez leva alguns minutos...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo [X] A instalacao falhou. Apague a pasta node_modules e rode de novo.
    pause
    exit /b 1
  )
) else (
  echo [1/2] Dependencias ja instaladas.
)
echo.

if not exist ".env" (
  echo [i] Criando .env a partir do .env.example
  copy /y ".env.example" ".env" >nul
)

echo [2/2] Iniciando o servidor de desenvolvimento...
echo.
echo     Endereco do site: http://localhost:5173
echo     Para parar: feche esta janela ou aperte Ctrl+C.
echo.
start "" http://localhost:5173
call npm run dev
pause
