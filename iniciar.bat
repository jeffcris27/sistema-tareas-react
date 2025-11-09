@echo off
chcp 65001 >nul
echo ========================================
echo Sistema de Gestión de Tareas
echo Iniciando...
echo ========================================
echo.

REM Verificar que existan los archivos .env
if not exist "backend\.env" (
    echo ❌ ERROR: No se encontró backend\.env
    echo.
    echo Ejecuta primero: instalar.bat
    echo.
    pause
    exit /b 1
)

if not exist ".env" (
    echo ❌ ERROR: No se encontró .env en la raíz
    echo.
    echo Ejecuta primero: instalar.bat
    echo.
    pause
    exit /b 1
)

echo ✅ Archivos de configuración encontrados
echo.
echo Iniciando Backend y Frontend...
echo.
echo ⚠️  Se abrirán DOS ventanas:
echo    - Terminal 1: Backend (puerto 3001)
echo    - Terminal 2: Frontend (puerto 5173)
echo.
echo ⚠️  NO CIERRES estas ventanas mientras uses el sistema
echo.
pause

REM Iniciar backend en nueva ventana
start "Backend - Sistema de Tareas" cmd /k "cd /d %~dp0backend && npm start"

REM Esperar 3 segundos para que el backend inicie
timeout /t 3 /nobreak >nul

REM Iniciar frontend en nueva ventana
start "Frontend - Sistema de Tareas" cmd /k "cd /d %~dp0 && npm run dev"

echo.
echo ========================================
echo Sistema Iniciado! ✅
echo ========================================
echo.
echo El backend está iniciando en: http://localhost:3001
echo El frontend está iniciando en: http://localhost:5173
echo.
echo Se abrirán automáticamente en tu navegador.
echo.
echo Para detener el sistema:
echo - Presiona Ctrl+C en cada ventana
echo - O simplemente cierra las ventanas
echo.

REM Esperar 8 segundos y abrir el navegador
timeout /t 8 /nobreak >nul
start http://localhost:5173

exit
