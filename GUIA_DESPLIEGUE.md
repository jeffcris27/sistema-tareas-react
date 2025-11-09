# Guía de Despliegue - Instalación en Nueva PC

Esta guía te ayudará a instalar y configurar el Sistema de Gestión de Tareas en una PC nueva que ya tiene MySQL instalado.

---

## 📋 Requisitos Previos

### Software Necesario

- ✅ **MySQL** - Ya instalado (versión 5.7 o superior)
- ⬇️ **Node.js** - Versión 16 o superior ([Descargar aquí](https://nodejs.org/))
- ⬇️ **Git** (opcional) - Para clonar el repositorio

### Verificar Instalaciones

```bash
# Verificar MySQL
mysql --version

# Verificar Node.js (después de instalar)
node --version
npm --version
```

---

## 📦 Paso 1: Copiar Archivos del Sistema

### Opción A: Copiar Carpeta Completa

1. Copia toda la carpeta `sistema1` a la nueva PC
2. Colócala en una ubicación de tu preferencia (ejemplo: `C:\Proyectos\sistema1`)

### Opción B: Usar USB/Red

```bash
# Copiar a USB
xcopy /E /I E:\DevClaude\sistema1 F:\sistema1

# En la PC nueva, copiar desde USB
xcopy /E /I F:\sistema1 C:\Proyectos\sistema1
```

### Opción C: Usar Git (si tienes repositorio)

```bash
git clone https://tu-repositorio/sistema1.git
cd sistema1
```

---

## 🗄️ Paso 2: Configurar la Base de Datos MySQL

### 2.1 Crear la Base de Datos

```bash
# Abrir MySQL
mysql -u root -p
```

Ejecutar los siguientes comandos:

```sql
-- Crear base de datos
CREATE DATABASE sistema_tareas;

-- Usar la base de datos
USE sistema_tareas;

-- Salir (temporalmente)
EXIT;
```

### 2.2 Importar el Esquema y Datos

```bash
# Importar estructura de tablas
mysql -u root -p sistema_tareas < C:\Proyectos\sistema1\backend\database\mysql_schema.sql

# Importar datos de prueba
mysql -u root -p sistema_tareas < C:\Proyectos\sistema1\backend\database\mysql_seed.sql
```

### 2.3 Verificar que se Importó Correctamente

```bash
mysql -u root -p
```

```sql
USE sistema_tareas;

-- Ver tablas creadas
SHOW TABLES;
-- Debe mostrar: analistas, equipos, tareas, usuarios

-- Ver datos de ejemplo
SELECT * FROM usuarios;
SELECT * FROM analistas;
SELECT * FROM tareas;

EXIT;
```

---

## ⚙️ Paso 3: Configurar el Backend

### 3.1 Navegar a la Carpeta del Backend

```bash
cd C:\Proyectos\sistema1\backend
```

### 3.2 Crear el Archivo de Configuración

Copia el archivo de ejemplo:

```bash
copy .env.example .env
```

### 3.3 Editar la Configuración

Abre el archivo `.env` con un editor de texto (Notepad++, VS Code, etc.) y configura:

```env
# Puerto del servidor (no cambiar a menos que 3001 esté ocupado)
PORT=3001
NODE_ENV=development

# Tipo de base de datos
DB_TYPE=mysql

# Clave secreta para JWT (puedes dejarla como está)
JWT_SECRET=tu_clave_secreta_super_segura_aqui

# IMPORTANTE: Configuración de MySQL
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=TU_PASSWORD_AQUI    # ← CAMBIAR POR TU CONTRASEÑA DE MYSQL
MYSQL_DATABASE=sistema_tareas

# MongoDB (no es necesario cambiar si no usas MongoDB)
MONGODB_URI=mongodb://localhost:27017/sistema_tareas

# Informix (no es necesario cambiar si no usas Informix)
INFORMIX_HOST=localhost
INFORMIX_PORT=9088
INFORMIX_DATABASE=sistema_tareas
INFORMIX_SERVER=informix
INFORMIX_USER=informix
INFORMIX_PASSWORD=
```

**⚠️ IMPORTANTE**: Cambia `MYSQL_PASSWORD` por tu contraseña real de MySQL.

### 3.4 Instalar Dependencias del Backend

```bash
npm install
```

Esto descargará e instalará todos los paquetes necesarios (express, mysql2, cors, etc.). Puede tomar unos minutos.

### 3.5 Probar el Backend

```bash
npm start
```

**Deberías ver:**
```
✅ Conectado a MySQL
🚀 Servidor corriendo en http://localhost:3001
📊 Base de datos: MYSQL
🌍 Entorno: development
```

**Si ves esto, el backend está funcionando correctamente!** ✅

Deja esta terminal abierta.

---

## 🎨 Paso 4: Configurar el Frontend

### 4.1 Abrir una NUEVA Terminal

⚠️ **IMPORTANTE**: No cierres la terminal del backend. Abre una nueva terminal.

### 4.2 Navegar a la Carpeta del Proyecto

```bash
cd C:\Proyectos\sistema1
```

### 4.3 Crear el Archivo de Configuración del Frontend

Copia el archivo de ejemplo:

```bash
copy .env.example .env
```

### 4.4 Editar la Configuración (opcional)

Abre `.env` y verifica:

```env
# Tipo de base de datos (para referencia)
VITE_DB_TYPE=mysql

# URL del backend API (no cambiar si el backend usa puerto 3001)
VITE_API_URL=http://localhost:3001/api
```

### 4.5 Instalar Dependencias del Frontend

```bash
npm install
```

Esto descargará React, Vite, TypeScript y todas las dependencias. Puede tomar unos minutos.

### 4.6 Iniciar el Frontend

```bash
npm run dev
```

**Deberías ver:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## 🌐 Paso 5: Abrir el Sistema en el Navegador

1. Abre tu navegador web (Chrome, Firefox, Edge, etc.)
2. Ve a: **http://localhost:5173**
3. Deberías ver la pantalla de login

### Credenciales de Prueba

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| admin | admin123 | Administrador |
| JCONDOR | 123456 | Administrador |
| lider.cpe | 123456 | Líder - CPE |
| jefferson | 123456 | Analista |

---

## ✅ Verificación Final

### Checklist de Verificación

- [ ] Backend corriendo en Terminal 1 (puerto 3001)
- [ ] Frontend corriendo en Terminal 2 (puerto 5173)
- [ ] MySQL con base de datos `sistema_tareas` creada
- [ ] Puedes hacer login con `admin / admin123`
- [ ] Puedes ver las tareas de ejemplo
- [ ] Puedes crear una nueva tarea
- [ ] Puedes editar un analista y los cambios se reflejan en las tareas

### Probar Conexión a la Base de Datos

1. Inicia sesión como admin
2. Ve a "Administrar Analistas"
3. Edita un analista (ejemplo: cambia "Jefferson" por "Jefferson Test")
4. Guarda
5. Ve a "Gestión de Tareas"
6. Las tareas deben mostrar "Jefferson Test" ✅

Si todo esto funciona, **¡la instalación fue exitosa!** 🎉

---

## 🔧 Configuración Adicional (Opcional)

### Habilitar Modo API

El sistema está configurado por defecto para usar la API. Verificar en:

**Archivo**: `src\context\AuthContext.tsx` línea 34

```typescript
const [usarAPI, setUsarAPI] = useState<boolean>(true);  // Debe estar en TRUE
```

Si está en `false`, cámbialo a `true` y reinicia el frontend (Ctrl+C y `npm run dev`).

---

## 🚨 Solución de Problemas Comunes

### Error: "ECONNREFUSED" en el navegador

**Causa**: El backend no está corriendo

**Solución**:
```bash
cd C:\Proyectos\sistema1\backend
npm start
```

---

### Error: "Access denied for user 'root'@'localhost'"

**Causa**: Contraseña incorrecta en `backend\.env`

**Solución**:
1. Abre `backend\.env`
2. Verifica que `MYSQL_PASSWORD` sea correcta
3. Reinicia el backend (Ctrl+C y `npm start`)

---

### Error: "Unknown database 'sistema_tareas'"

**Causa**: La base de datos no fue creada

**Solución**:
```bash
mysql -u root -p
```

```sql
CREATE DATABASE sistema_tareas;
EXIT;
```

Luego importa los datos:
```bash
mysql -u root -p sistema_tareas < backend\database\mysql_schema.sql
mysql -u root -p sistema_tareas < backend\database\mysql_seed.sql
```

---

### Error: "Port 3001 is already in use"

**Causa**: Otro proceso está usando el puerto 3001

**Solución Windows**:
```bash
# Ver qué proceso usa el puerto
netstat -ano | findstr :3001

# Matar el proceso (reemplaza 12345 con el PID que aparece)
taskkill /PID 12345 /F

# Reiniciar backend
npm start
```

---

### El sistema muestra datos de prueba hardcodeados (no de MySQL)

**Causa**: El modo API está desactivado

**Solución**:
1. Abre `src\context\AuthContext.tsx`
2. Busca la línea 34
3. Cambia a: `const [usarAPI, setUsarAPI] = useState<boolean>(true);`
4. Reinicia el frontend

---

### Error: "Cannot find module"

**Causa**: Las dependencias no están instaladas

**Solución**:
```bash
# En backend
cd backend
npm install

# En frontend
cd ..
npm install
```

---

## 📂 Estructura de Archivos Necesarios

Asegúrate de copiar estas carpetas y archivos:

```
sistema1/
├── backend/
│   ├── config/
│   ├── database/
│   │   ├── mysql_schema.sql    ← IMPORTANTE
│   │   └── mysql_seed.sql      ← IMPORTANTE
│   ├── routes/
│   ├── .env.example            ← COPIAR y RENOMBRAR a .env
│   ├── package.json
│   └── server.js
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── services/
│   ├── App.tsx
│   └── ...
├── .env.example               ← COPIAR y RENOMBRAR a .env
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## 🔄 Flujo de Trabajo Diario

Una vez instalado, para usar el sistema diariamente:

### 1. Abrir Terminal 1 (Backend)
```bash
cd C:\Proyectos\sistema1\backend
npm start
```

### 2. Abrir Terminal 2 (Frontend)
```bash
cd C:\Proyectos\sistema1
npm run dev
```

### 3. Abrir Navegador
http://localhost:5173

### 4. Al Terminar
- Presiona **Ctrl+C** en ambas terminales
- Cierra las terminales

---

## 📚 Documentación Adicional

Para más información, consulta:

- [EJECUTAR_SISTEMA.md](EJECUTAR_SISTEMA.md) - Cómo ejecutar el sistema
- [DATABASE_README.md](DATABASE_README.md) - Documentación completa de bases de datos
- [INICIO_RAPIDO.md](INICIO_RAPIDO.md) - Guía rápida de inicio
- [CAMBIOS_API.md](CAMBIOS_API.md) - Integración con API
- [SINCRONIZACION_DATOS.md](SINCRONIZACION_DATOS.md) - Sincronización automática

---

## 🎯 Resumen de Comandos

```bash
# 1. Crear base de datos
mysql -u root -p
CREATE DATABASE sistema_tareas;
EXIT;

# 2. Importar datos
mysql -u root -p sistema_tareas < backend\database\mysql_schema.sql
mysql -u root -p sistema_tareas < backend\database\mysql_seed.sql

# 3. Configurar backend
cd backend
copy .env.example .env
# Editar .env con tu contraseña de MySQL
npm install
npm start

# 4. Configurar frontend (en nueva terminal)
cd ..
copy .env.example .env
npm install
npm run dev

# 5. Abrir navegador
# http://localhost:5173
```

---

## 💡 Consejos Finales

1. **Siempre mantén dos terminales abiertas** mientras uses el sistema
2. **No cierres las terminales** mientras trabajas
3. **Haz backup de la base de datos** periódicamente:
   ```bash
   mysqldump -u root -p sistema_tareas > backup.sql
   ```
4. **Para producción**, considera usar PM2 para el backend:
   ```bash
   npm install -g pm2
   pm2 start backend/server.js
   ```

---

## 📞 Soporte

Si encuentras problemas no cubiertos en esta guía:

1. Revisa los logs en ambas terminales
2. Verifica los errores en la consola del navegador (F12)
3. Consulta la documentación adicional
4. Verifica que MySQL esté corriendo: `net start MySQL`

¡Buena suerte con la instalación! 🚀
