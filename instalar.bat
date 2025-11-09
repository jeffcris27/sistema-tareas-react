@echo off
chcp 65001 >nul
echo ========================================
echo Sistema de Gestión de Tareas
echo Script de Instalación Automática
echo ========================================
echo.

REM Verificar si Node.js está instalado
where node >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ❌ ERROR: Node.js no está instalado
    echo.
    echo Por favor descarga e instala Node.js desde:
    echo https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js detectado:
node --version
echo.

REM Verificar si MySQL está disponible
where mysql >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ⚠️  ADVERTENCIA: MySQL no detectado en PATH
    echo.
    echo Asegúrate de que MySQL esté instalado y configurado.
    echo Puedes continuar si MySQL está instalado pero no en PATH.
    echo.
    choice /C SN /M "¿Deseas continuar?"
    if errorlevel 2 exit /b 1
)

echo.
echo ========================================
echo Paso 1: Instalar dependencias del Backend
echo ========================================
echo.

cd backend
if not exist ".env" (
    echo Creando archivo .env desde .env.example...
    copy .env.example .env >nul
    echo ✅ Archivo .env creado
    echo.
    echo ⚠️  IMPORTANTE: Debes editar backend\.env y configurar tu contraseña de MySQL
    echo.
) else (
    echo ℹ️  El archivo .env ya existe
)

echo Instalando dependencias del backend...
call npm install
if %ERRORLEVEL% neq 0 (
    echo ❌ Error al instalar dependencias del backend
    pause
    exit /b 1
)
echo ✅ Dependencias del backend instaladas
echo.

cd ..

echo.
echo ========================================
echo Paso 2: Instalar dependencias del Frontend
echo ========================================
echo.

if not exist ".env" (
    echo Creando archivo .env desde .env.example...
    copy .env.example .env >nul
    echo ✅ Archivo .env creado
) else (
    echo ℹ️  El archivo .env ya existe
)

echo Instalando dependencias del frontend...
call npm install
if %ERRORLEVEL% neq 0 (
    echo ❌ Error al instalar dependencias del frontend
    pause
    exit /b 1
)
echo ✅ Dependencias del frontend instaladas
echo.

echo.
echo ========================================
echo Instalación Completada! ✅
echo ========================================
echo.
echo Próximos pasos:
echo.
echo 1. Configura la base de datos MySQL:
echo    - Abre MySQL: mysql -u root -p
echo    - Crea la BD: CREATE DATABASE sistema_tareas;
echo    - Importa datos:
echo      mysql -u root -p sistema_tareas ^< backend\database\mysql_schema.sql
echo      mysql -u root -p sistema_tareas ^< backend\database\mysql_seed.sql
echo.
echo 2. Edita backend\.env y configura tu contraseña de MySQL
echo.
echo 3. Inicia el sistema ejecutando: iniciar.bat
echo.
echo Para más información, consulta GUIA_DESPLIEGUE.md
echo.
pause
