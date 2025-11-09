# Guía de Inicio Rápido - Sistema de Gestión de Tareas

## Paso 1: Configurar la Base de Datos MySQL

### Opción A: Crear base de datos desde SQL

```bash
# Abrir MySQL
mysql -u root -p

# Ejecutar los scripts
source backend/database/mysql_schema.sql
source backend/database/mysql_seed.sql
```

### Opción B: Crear base de datos manualmente

```sql
CREATE DATABASE sistema_tareas;
USE sistema_tareas;
-- Luego ejecutar el contenido de mysql_schema.sql y mysql_seed.sql
```

## Paso 2: Configurar Variables de Entorno

El archivo `backend/.env` ya está creado. **Edita la contraseña de MySQL si es necesario:**

```env
MYSQL_PASSWORD=tu_password_aqui
```

## Paso 3: Iniciar el Backend

```bash
cd backend
npm install  # Solo la primera vez
npm start    # o npm run dev para desarrollo
```

Deberías ver:
```
✅ Conectado a MySQL
🚀 Servidor corriendo en http://localhost:3001
📊 Base de datos: MYSQL
```

## Paso 4: Verificar que el Frontend use la API

El archivo `src/context/AuthContext.tsx` debe tener:

```typescript
const [usarAPI, setUsarAPI] = useState<boolean>(true); // TRUE para usar API
```

## Paso 5: Iniciar el Frontend

En una **nueva terminal**:

```bash
cd E:\DevClaude\sistema1
npm run dev
```

## Paso 6: Probar el Sistema

1. Abre el navegador en: http://localhost:5173
2. Inicia sesión con:
   - Usuario: `admin`
   - Contraseña: `admin123`

## Verificar que está usando la Base de Datos

Para confirmar que el sistema está consumiendo datos de MySQL:

1. **Opción 1**: Revisa la consola del navegador (F12):
   - Si ves peticiones a `http://localhost:3001/api/...` → ✅ Está usando la API

2. **Opción 2**: Modifica un registro en MySQL:
   ```sql
   UPDATE tareas SET titulo = 'PRUEBA API' WHERE id = 1;
   ```
   - Refresca el navegador
   - Si ves "PRUEBA API" → ✅ Está conectado a MySQL

3. **Opción 3**: Revisa la consola del backend:
   - Deberías ver logs de las peticiones GET, POST, PUT, DELETE

## Solución de Problemas

### Error: "ECONNREFUSED" o "Network Error"
- ✅ Verifica que el backend esté corriendo en http://localhost:3001
- ✅ Verifica que `VITE_API_URL` en `.env` sea correcto

### Error: "Access denied for user"
- ✅ Verifica la contraseña de MySQL en `backend/.env`
- ✅ Asegúrate de que el usuario tenga permisos

### El sistema muestra datos de prueba hardcodeados
- ✅ Verifica que `usarAPI` esté en `true` en `AuthContext.tsx:34`
- ✅ Reinicia el frontend después de cambiar

### Error: "Cannot find module"
- ✅ Ejecuta `npm install` en el directorio `backend`

## Modo de Desarrollo vs Producción

### Modo Local (sin base de datos)
```typescript
const [usarAPI, setUsarAPI] = useState<boolean>(false);
```
- Usa datos hardcodeados en `src/data.ts`
- No requiere backend ni base de datos
- Útil para desarrollo rápido

### Modo API (con base de datos)
```typescript
const [usarAPI, setUsarAPI] = useState<boolean>(true);
```
- Consume datos de MySQL/MongoDB
- Requiere backend corriendo
- Datos persistentes en base de datos

## Usuarios de Prueba en la Base de Datos

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| admin | admin123 | Administrador |
| JCONDOR | 123456 | Administrador |
| lider.cpe | 123456 | Líder - CPE |
| lider.recaudacion | 123456 | Líder - Recaudación |
| jefferson | 123456 | Analista - CPE |
| ana | 123456 | Analista - Recaudación |

## Siguiente Paso: Producción

Para desplegar en producción, consulta [DATABASE_README.md](DATABASE_README.md) para:
- Configuración de seguridad
- Hasheo de contraseñas con bcrypt
- Configuración de HTTPS
- Variables de entorno de producción
