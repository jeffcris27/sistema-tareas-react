# Configuración de Base de Datos - Sistema de Gestión de Tareas

Este sistema soporta tres tipos de bases de datos: **MySQL**, **MongoDB** e **Informix**.

## Índice
- [Requisitos](#requisitos)
- [Configuración Inicial](#configuración-inicial)
- [MySQL](#mysql)
- [MongoDB](#mongodb)
- [Informix](#informix)
- [Iniciar el Backend](#iniciar-el-backend)
- [Configurar el Frontend](#configurar-el-frontend)
- [API Endpoints](#api-endpoints)

---

## Requisitos

### Backend
- Node.js v16 o superior
- npm o yarn

### Bases de Datos
- **MySQL**: MySQL 8.0+ o MariaDB 10.5+
- **MongoDB**: MongoDB 4.4+
- **Informix**: Informix 12.10+ (requiere configuración adicional)

---

## Configuración Inicial

### 1. Instalar dependencias del backend

```bash
cd backend
npm install
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de base de datos.

---

## MySQL

### Instalación de MySQL

**Windows:**
- Descarga e instala desde: https://dev.mysql.com/downloads/installer/

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install mysql-server
sudo mysql_secure_installation
```

**macOS:**
```bash
brew install mysql
brew services start mysql
```

### Configuración

1. **Crear la base de datos y tablas:**

```bash
mysql -u root -p < backend/database/mysql_schema.sql
```

2. **Insertar datos de prueba (opcional):**

```bash
mysql -u root -p < backend/database/mysql_seed.sql
```

3. **Configurar `.env`:**

```env
DB_TYPE=mysql
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=tu_password
MYSQL_DATABASE=sistema_tareas
```

---

## MongoDB

### Instalación de MongoDB

**Windows:**
- Descarga desde: https://www.mongodb.com/try/download/community

**Linux (Ubuntu):**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
```

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Configuración

1. **Iniciar MongoDB:**

```bash
mongod --dbpath /path/to/data/directory
```

2. **Configurar `.env`:**

```env
DB_TYPE=mongodb
MONGODB_URI=mongodb://localhost:27017/sistema_tareas
```

3. **Nota:** MongoDB creará automáticamente las colecciones cuando se inserten datos.

---

## Informix

### Versión Soportada

Este sistema ha sido configurado para trabajar con:
- **Informix Dynamic Server**: 12.10.FC16W1AEE
- **Driver JDBC**: 4.10.JC4 (com.informix.jdbc.IfxDriver)
- **Driver Node.js**: ifxnjs (requiere Informix Client SDK 4.10 xC2 o superior)

### Requisitos Previos

1. **Informix Client SDK 4.10 xC2 o superior**
   - Descarga desde IBM: https://www.ibm.com/products/informix
   - El Client SDK es necesario para compilar el driver `ifxnjs`

2. **Variables de entorno del sistema**

   **Windows:**
   ```batch
   set INFORMIXDIR=C:\informix
   set PATH=%PATH%;%INFORMIXDIR%\bin
   ```

   **Linux/macOS:**
   ```bash
   export INFORMIXDIR=/opt/informix
   export LD_LIBRARY_PATH=$INFORMIXDIR/lib:$INFORMIXDIR/lib/esql:$LD_LIBRARY_PATH
   export PATH=$INFORMIXDIR/bin:$PATH
   ```

### Instalación del Driver

1. **Instalar el driver ifxnjs:**

```bash
cd backend
npm install ifxnjs
```

**Nota:** La instalación de `ifxnjs` puede fallar si:
- No tienes el Informix Client SDK instalado
- Las variables de entorno no están configuradas correctamente
- No tienes permisos de administrador (Windows) o sudo (Linux)

### Configuración

1. **Configurar `.env` en el backend:**

```env
DB_TYPE=informix
INFORMIX_HOST=localhost
INFORMIX_PORT=9088
INFORMIX_DATABASE=sistema_tareas
INFORMIX_SERVER=informix
INFORMIX_USER=informix
INFORMIX_PASSWORD=tu_password
INFORMIX_PROTOCOL=onsoctcp
```

**Parámetros importantes:**
- `INFORMIX_SERVER`: Nombre del servidor Informix (debe coincidir con sqlhosts)
- `INFORMIX_PORT`: Puerto de conexión (generalmente 9088 o 9089)
- `INFORMIX_PROTOCOL`: Protocolo de comunicación (onsoctcp, onsoctls, ontlitcp)
- `INFORMIX_DATABASE`: Nombre de la base de datos en Informix

2. **Verificar archivo sqlhosts**

El archivo `sqlhosts` debe contener una entrada para tu servidor:

```
# Linux/macOS: $INFORMIXDIR/etc/sqlhosts
# Windows: %INFORMIXDIR%\etc\sqlhosts

informix    onsoctcp    localhost    9088
```

### Crear Base de Datos en Informix

```sql
-- Conectar como usuario informix
dbaccess - <<EOF

CREATE DATABASE sistema_tareas WITH LOG;

-- Crear tablas
CREATE TABLE equipos (
    nombre VARCHAR(50) PRIMARY KEY,
    descripcion VARCHAR(255)
);

CREATE TABLE analistas (
    id VARCHAR(36) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    equipo VARCHAR(50),
    FOREIGN KEY (equipo) REFERENCES equipos(nombre)
);

CREATE TABLE usuarios (
    id VARCHAR(36) PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL,
    analista_id VARCHAR(36),
    equipo VARCHAR(50),
    FOREIGN KEY (analista_id) REFERENCES analistas(id),
    FOREIGN KEY (equipo) REFERENCES equipos(nombre)
);

CREATE TABLE tareas (
    id SERIAL PRIMARY KEY,
    ticket VARCHAR(50),
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    analista_id VARCHAR(36),
    equipo VARCHAR(50),
    estado_proceso VARCHAR(20),
    estado_solucion VARCHAR(50),
    prioridad VARCHAR(10),
    fecha_creacion DATETIME YEAR TO SECOND DEFAULT CURRENT YEAR TO SECOND,
    fecha_actualizacion DATETIME YEAR TO SECOND,
    FOREIGN KEY (analista_id) REFERENCES analistas(id),
    FOREIGN KEY (equipo) REFERENCES equipos(nombre)
);

EOF
```

### Probar la Conexión

Puedes probar la conexión a Informix usando el siguiente comando:

```bash
# Usando dbaccess
dbaccess sistema_tareas <<EOF
SELECT FIRST 1 * FROM systables;
EOF
```

O desde Node.js (backend):

```bash
cd backend
node -e "
const { initDatabase, getConnection, closeDatabase } = require('./config/database');
(async () => {
  try {
    await initDatabase();
    console.log('Conexión exitosa a Informix');
    await closeDatabase();
  } catch (error) {
    console.error('Error:', error);
  }
})();
"
```

### Notas de Implementación

- El sistema usa **connection pooling** con un pool de 10 conexiones simultáneas
- Las consultas SQL deben ser compatibles con Informix SQL syntax
- El driver `ifxnjs` utiliza callbacks y promesas para operaciones asíncronas
- La conexión se establece mediante un connection string con formato específico:
  ```
  SERVER=nombre_server;DATABASE=nombre_bd;HOST=ip;SERVICE=puerto;UID=usuario;PWD=password;PROTOCOL=onsoctcp
  ```

### Solución de Problemas

**Error: "Driver Informix (ifxnjs) no está instalado"**
- Ejecuta: `npm install ifxnjs` en el directorio backend
- Verifica que el Informix Client SDK esté instalado
- Revisa las variables de entorno INFORMIXDIR

**Error: "Cannot connect to database server"**
- Verifica que el servidor Informix esté corriendo
- Confirma que el puerto esté abierto (firewall)
- Revisa el archivo sqlhosts
- Verifica credenciales de usuario y contraseña

**Error al compilar ifxnjs**
- En Windows: Ejecuta como Administrador
- En Linux: Puede requerir herramientas de compilación (`build-essential`, `python`)
- Verifica que el Client SDK sea la versión correcta (4.10 xC2+)

**Error: "SQL statement not found"**
- Algunas consultas SQL pueden requerir ajustes para sintaxis de Informix
- Usa `FIRST N` en lugar de `LIMIT N` para limitar resultados
- Los tipos de datos pueden ser diferentes (ejemplo: `SERIAL` en lugar de `AUTO_INCREMENT`)

---

## Iniciar el Backend

Una vez configurada la base de datos:

```bash
cd backend
npm start
```

Para desarrollo con auto-reinicio:

```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:3001`

---

## Configurar el Frontend

### 1. Crear archivo `.env` en la raíz del proyecto

```bash
cp .env.example .env
```

### 2. Configurar variables de entorno

```env
# Tipo de base de datos (para referencia)
VITE_DB_TYPE=mysql

# URL del backend API
VITE_API_URL=http://localhost:3001/api
```

### 3. Habilitar modo API

En el código, el sistema puede funcionar en dos modos:

- **Modo Local** (por defecto): Usa datos hardcodeados en `src/data.ts`
- **Modo API**: Consume datos del backend

Para activar el modo API, actualiza el `AuthContext`:

```typescript
const [usarAPI, setUsarAPI] = useState<boolean>(true); // Cambiar a true
```

---

## API Endpoints

### Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/login` | Iniciar sesión |

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "usuario": { ... },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Tareas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/tareas` | Obtener todas las tareas |
| GET | `/api/tareas/:id` | Obtener una tarea |
| POST | `/api/tareas` | Crear una tarea |
| PUT | `/api/tareas/:id` | Actualizar una tarea |
| DELETE | `/api/tareas/:id` | Eliminar una tarea |

### Usuarios

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/usuarios` | Obtener todos los usuarios |
| POST | `/api/usuarios` | Crear un usuario |
| PUT | `/api/usuarios/:id` | Actualizar un usuario |
| DELETE | `/api/usuarios/:id` | Eliminar un usuario |

### Analistas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/analistas` | Obtener todos los analistas |
| POST | `/api/analistas` | Crear un analista |
| PUT | `/api/analistas/:id` | Actualizar un analista |
| DELETE | `/api/analistas/:id` | Eliminar un analista |

### Equipos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/equipos` | Obtener todos los equipos |
| POST | `/api/equipos` | Crear un equipo |
| PUT | `/api/equipos/:nombre` | Actualizar un equipo |
| DELETE | `/api/equipos/:nombre` | Eliminar un equipo |

### Estados

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/estados/proceso` | Obtener estados de proceso |
| GET | `/api/estados/solucion` | Obtener estados de solución |

---

## Estructura de Archivos

```
sistema1/
├── backend/
│   ├── config/
│   │   └── database.js          # Configuración de conexión BD
│   ├── routes/
│   │   ├── auth.js              # Rutas de autenticación
│   │   ├── tareas.js            # CRUD de tareas
│   │   ├── usuarios.js          # CRUD de usuarios
│   │   ├── analistas.js         # CRUD de analistas
│   │   ├── equipos.js           # CRUD de equipos
│   │   └── estados.js           # Estados del sistema
│   ├── database/
│   │   ├── mysql_schema.sql     # Esquema MySQL
│   │   └── mysql_seed.sql       # Datos de prueba MySQL
│   ├── .env.example             # Ejemplo de variables de entorno
│   ├── package.json
│   └── server.js                # Servidor Express
├── src/
│   ├── config/
│   │   └── database.ts          # Config frontend
│   ├── services/
│   │   └── api.ts               # Cliente API
│   ├── hooks/
│   │   ├── useTareas.ts
│   │   ├── useUsuarios.ts
│   │   ├── useAnalistas.ts
│   │   ├── useEquipos.ts
│   │   └── useEstados.ts
│   └── ...
└── .env.example                 # Ejemplo variables frontend
```

---

## Solución de Problemas

### Error: "ECONNREFUSED"
- Verifica que el servidor backend esté corriendo
- Confirma que el puerto 3001 esté disponible
- Revisa que `VITE_API_URL` en el frontend apunte al backend correcto

### Error: "Access denied for user"
- Verifica las credenciales en `.env`
- Asegúrate de que el usuario tenga permisos en la base de datos

### Error: "Cannot find module"
- Ejecuta `npm install` en el directorio backend
- Verifica que todas las dependencias estén instaladas

### MongoDB no inicia
- Verifica que el servicio esté corriendo: `sudo systemctl status mongod`
- Revisa los logs: `sudo journalctl -u mongod`

---

## Modo de Desarrollo vs Producción

### Desarrollo
- Usa datos locales hardcodeados por defecto
- Configurar `usarAPI = false` en AuthContext
- No requiere backend

### Producción
- Configurar `usarAPI = true` en AuthContext
- Backend debe estar corriendo
- Base de datos debe estar configurada
- Variables de entorno correctamente establecidas

---

## Seguridad

**IMPORTANTE:** En producción:
1. Cambia `JWT_SECRET` a una clave segura y única
2. Hashea todas las contraseñas con bcrypt
3. Usa HTTPS para comunicación cliente-servidor
4. Implementa rate limiting en el backend
5. Valida y sanitiza todas las entradas de usuario
6. Usa prepared statements para prevenir SQL injection
7. Implementa refresh tokens para JWT
8. Configura CORS apropiadamente

---

## Licencia

Este proyecto es privado y de uso interno.
