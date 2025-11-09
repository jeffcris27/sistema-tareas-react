@echo off
chcp 65001 >nul
echo ========================================
echo Sistema de Gestión de Tareas
echo Importar Base de Datos MySQL
echo ========================================
echo.

REM Verificar si MySQL está disponible
where mysql >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ❌ ERROR: MySQL no está en el PATH del sistema
    echo.
    echo Por favor:
    echo 1. Verifica que MySQL esté instalado
    echo 2. Agrega MySQL a las variables de entorno PATH
    echo    Ruta típica: C:\Program Files\MySQL\MySQL Server 8.0\bin
    echo.
    echo O ejecuta este script desde el CMD de MySQL
    echo.
    pause
    exit /b 1
)

echo ✅ MySQL detectado
echo.

REM Solicitar credenciales
set /p MYSQL_USER="Ingresa el usuario de MySQL (default: root): "
if "%MYSQL_USER%"=="" set MYSQL_USER=root

echo.
echo ========================================
echo Paso 1: Crear Base de Datos
echo ========================================
echo.

echo Ingresa la contraseña de MySQL para el usuario '%MYSQL_USER%':
mysql -u %MYSQL_USER% -p -e "CREATE DATABASE IF NOT EXISTS sistema_tareas; USE sistema_tareas; SELECT 'Base de datos sistema_tareas creada/verificada' as STATUS;"

if %ERRORLEVEL% neq 0 (
    echo.
    echo ❌ Error al conectar con MySQL o crear la base de datos
    echo Verifica tu usuario y contraseña
    pause
    exit /b 1
)

echo.
echo ✅ Base de datos 'sistema_tareas' verificada
echo.

echo ========================================
echo Paso 2: Importar Esquema (Tablas)
echo ========================================
echo.

if not exist "backend\database\mysql_schema.sql" (
    echo ❌ ERROR: No se encontró backend\database\mysql_schema.sql
    pause
    exit /b 1
)

echo Importando estructura de tablas...
echo Ingresa nuevamente la contraseña de MySQL:
mysql -u %MYSQL_USER% -p sistema_tareas < backend\database\mysql_schema.sql

if %ERRORLEVEL% neq 0 (
    echo ❌ Error al importar el esquema
    pause
    exit /b 1
)

echo ✅ Esquema importado correctamente
echo.

echo ========================================
echo Paso 3: Importar Datos de Prueba
echo ========================================
echo.

if not exist "backend\database\mysql_seed.sql" (
    echo ❌ ERROR: No se encontró backend\database\mysql_seed.sql
    pause
    exit /b 1
)

echo Importando datos de prueba...
echo Ingresa nuevamente la contraseña de MySQL:
mysql -u %MYSQL_USER% -p sistema_tareas < backend\database\mysql_seed.sql

if %ERRORLEVEL% neq 0 (
    echo ❌ Error al importar los datos
    pause
    exit /b 1
)

echo ✅ Datos importados correctamente
echo.

echo ========================================
echo Paso 4: Verificar Instalación
echo ========================================
echo.

echo Verificando tablas creadas...
echo Ingresa nuevamente la contraseña de MySQL:
mysql -u %MYSQL_USER% -p -e "USE sistema_tareas; SHOW TABLES; SELECT COUNT(*) as total_usuarios FROM usuarios; SELECT COUNT(*) as total_analistas FROM analistas; SELECT COUNT(*) as total_tareas FROM tareas;"

echo.
echo ========================================
echo Importación Completada! ✅
echo ========================================
echo.
echo Resumen:
echo - Base de datos: sistema_tareas
echo - Tablas: analistas, equipos, tareas, usuarios
echo - Datos de prueba: Importados
echo.
echo Próximos pasos:
echo 1. Verifica que backend\.env tenga la contraseña correcta de MySQL
echo 2. Ejecuta: iniciar.bat para iniciar el sistema
echo.
echo Usuarios de prueba:
echo - admin / admin123 (Administrador)
echo - JCONDOR / 123456 (Administrador)
echo - lider.cpe / 123456 (Líder)
echo - jefferson / 123456 (Analista)
echo.
pause
