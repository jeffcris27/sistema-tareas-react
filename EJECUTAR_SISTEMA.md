# Cómo Ejecutar el Sistema Completo

## Problema Diagnosticado

**Error**: `ERR_CONNECTION_REFUSED` en todas las peticiones a `http://localhost:3001/api/*`

**Causa**: El servidor backend NO estaba corriendo.

**Solución**: Siempre debes tener **DOS terminales abiertas** - una para el backend y otra para el frontend.

---

## Pasos para Ejecutar el Sistema

### 1️⃣ Terminal 1: Iniciar el Backend

```bash
cd E:\DevClaude\sistema1\backend
npm start
```

**Deberías ver:**
```
✅ Conectado a MySQL
🚀 Servidor corriendo en http://localhost:3001
📊 Base de datos: MYSQL
🌍 Entorno: development
```

⚠️ **IMPORTANTE**: **NO cierres esta terminal**. El backend debe estar corriendo mientras uses el sistema.

---

### 2️⃣ Terminal 2: Iniciar el Frontend

**En una NUEVA terminal** (mantén la primera abierta):

```bash
cd E:\DevClaude\sistema1
npm run dev
```

**Deberías ver:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

### 3️⃣ Abrir el Navegador

Abre tu navegador en: **http://localhost:5173**

---

## Verificar que Todo Funciona

### ✅ Checklist de Verificación

1. **Backend corriendo**:
   ```bash
   # En una terminal nueva
   curl http://localhost:3001/
   ```

   Debe responder:
   ```json
   {"message":"API Sistema de Gestión de Tareas","version":"1.0.0","database":"mysql","status":"running"}
   ```

2. **Frontend conectado**:
   - Abre DevTools (F12) → pestaña **Network**
   - Inicia sesión en el sistema
   - Debes ver peticiones a `http://localhost:3001/api/...` con status **200 OK**

3. **MySQL conectado**:
   - El backend debe mostrar: `✅ Conectado a MySQL`
   - Si no, verifica las credenciales en `backend/.env`

---

## Errores Comunes

### ❌ Error: `ERR_CONNECTION_REFUSED`

**Causa**: El backend NO está corriendo

**Solución**:
```bash
# Terminal 1
cd E:\DevClaude\sistema1\backend
npm start
```

---

### ❌ Error: `EADDRINUSE: address already in use :::3001`

**Causa**: Ya hay un proceso usando el puerto 3001

**Solución Windows**:
```bash
# Encontrar el proceso
netstat -ano | findstr :3001

# Resultado ejemplo:
# TCP    0.0.0.0:3001    0.0.0.0:0    LISTENING    12252
#                                                   ^^^^^ PID

# Matar el proceso (reemplaza 12252 con el PID que encontraste)
taskkill /PID 12252 /F

# Ahora puedes iniciar el backend nuevamente
npm start
```

---

### ❌ Error: `Access denied for user 'root'@'localhost'`

**Causa**: Contraseña incorrecta de MySQL

**Solución**:
1. Abre `backend/.env`
2. Actualiza la línea:
   ```env
   MYSQL_PASSWORD=tu_password_aqui
   ```
3. Reinicia el backend

---

### ❌ Error: `Unknown database 'sistema_tareas'`

**Causa**: La base de datos no existe

**Solución**:
```bash
mysql -u root -p
```

Luego ejecuta:
```sql
CREATE DATABASE sistema_tareas;
USE sistema_tareas;
source E:\DevClaude\sistema1\backend\database\mysql_schema.sql
source E:\DevClaude\sistema1\backend\database\mysql_seed.sql
```

---

## Detener el Sistema

### Opción 1: Temporal (mantiene terminales abiertas)

- En cada terminal, presiona: **Ctrl + C**

### Opción 2: Cerrar terminales

- Simplemente cierra las ventanas de terminal
- La próxima vez deberás iniciar ambos servidores nuevamente

---

## Modo Desarrollo vs Producción

### 🔧 Desarrollo (Actual)

**Backend**:
```bash
npm start  # Puerto 3001
```

**Frontend**:
```bash
npm run dev  # Puerto 5173
```

### 🚀 Producción (Futuro)

**Backend**:
```bash
npm install pm2 -g
pm2 start server.js --name "tareas-backend"
pm2 save
```

**Frontend** (compilar):
```bash
npm run build
# Los archivos estáticos estarán en dist/
```

---

## Comandos Útiles

### Ver logs del backend en tiempo real

Si iniciaste el backend en background, puedes ver los logs con:
```bash
# Si usas pm2
pm2 logs tareas-backend

# Si usas la terminal normal
# Los logs se muestran directamente en la terminal donde ejecutaste `npm start`
```

### Reiniciar el backend

```bash
# En la terminal del backend
Ctrl + C  # Detener
npm start  # Iniciar nuevamente
```

### Limpiar caché y reinstalar

Si algo no funciona:
```bash
# Backend
cd backend
rm -rf node_modules
npm install

# Frontend
cd ..
rm -rf node_modules
npm install
```

---

## Flujo de Trabajo Diario

1. Abrir terminal 1 → `cd backend && npm start`
2. Abrir terminal 2 → `cd sistema1 && npm run dev`
3. Abrir navegador → `http://localhost:5173`
4. Trabajar normalmente
5. Al terminar → **Ctrl + C** en ambas terminales

---

## Resumen Visual

```
┌─────────────────────────────────────────────────────┐
│  Terminal 1: Backend                                │
│  E:\DevClaude\sistema1\backend                      │
│  $ npm start                                        │
│  ✅ Conectado a MySQL                               │
│  🚀 http://localhost:3001                           │
│  [Mantener abierta - NO cerrar]                    │
└─────────────────────────────────────────────────────┘
                          ↓
                    Conecta con
                          ↓
┌─────────────────────────────────────────────────────┐
│  MySQL Database                                     │
│  puerto: 3306                                       │
│  base de datos: sistema_tareas                      │
└─────────────────────────────────────────────────────┘
                          ↑
                    Consume datos
                          ↑
┌─────────────────────────────────────────────────────┐
│  Terminal 2: Frontend                               │
│  E:\DevClaude\sistema1                              │
│  $ npm run dev                                      │
│  🌐 http://localhost:5173                           │
│  [Mantener abierta - NO cerrar]                    │
└─────────────────────────────────────────────────────┘
                          ↓
                    Se abre en
                          ↓
┌─────────────────────────────────────────────────────┐
│  Navegador                                          │
│  http://localhost:5173                              │
│  (Frontend React/Vite)                              │
└─────────────────────────────────────────────────────┘
```

---

## Contacto y Soporte

Si encuentras más errores:
1. Revisa los logs en ambas terminales
2. Verifica los errores en DevTools (F12) del navegador
3. Consulta los archivos de documentación:
   - [DATABASE_README.md](DATABASE_README.md)
   - [INICIO_RAPIDO.md](INICIO_RAPIDO.md)
   - [CAMBIOS_API.md](CAMBIOS_API.md)
