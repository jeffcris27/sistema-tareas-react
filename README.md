# Sistema de Gestión de Tareas

Sistema web completo para la gestión de tareas con roles de usuario (Administrador, Líder, Analista), equipos de trabajo y seguimiento de estados.

## 🚀 Instalación Rápida (PC Nueva)

### Requisitos
- Node.js 16+ ([Descargar](https://nodejs.org/))
- MySQL 5.7+ (Ya instalado)

### Pasos de Instalación

1. **Copiar el proyecto** a la nueva PC
2. **Ejecutar el instalador** (doble click):
   ```
   instalar.bat
   ```
3. **Importar la base de datos** (doble click):
   ```
   importar-bd.bat
   ```
4. **Configurar contraseña de MySQL**:
   - Abrir `backend\.env`
   - Cambiar `MYSQL_PASSWORD=` por tu contraseña
5. **Iniciar el sistema** (doble click):
   ```
   iniciar.bat
   ```

¡Listo! El navegador se abrirá automáticamente en http://localhost:5173

---

## 📖 Documentación Completa

### Guías de Instalación
- 📘 [GUIA_DESPLIEGUE.md](GUIA_DESPLIEGUE.md) - Guía completa paso a paso
- 🚀 [INICIO_RAPIDO.md](INICIO_RAPIDO.md) - Inicio rápido del sistema
- ⚡ [EJECUTAR_SISTEMA.md](EJECUTAR_SISTEMA.md) - Cómo ejecutar el sistema

### Documentación Técnica
- 🗄️ [DATABASE_README.md](DATABASE_README.md) - Configuración de bases de datos
- 🔄 [CAMBIOS_API.md](CAMBIOS_API.md) - Integración con API REST
- 🔗 [SINCRONIZACION_DATOS.md](SINCRONIZACION_DATOS.md) - Sincronización automática

---

## 🎯 Características Principales

### ✅ Gestión de Tareas
- Crear, editar y eliminar tareas
- Estados de proceso: Asignado, Iniciado, Atendido, Devuelto, Cerrado, Rechazado
- Estados de solución: Por Iniciar, En Análisis, Raíz Identificada, etc.
- Prioridades: Baja, Media, Alta
- Filtros avanzados por analista, equipo, estado, prioridad
- Búsqueda general
- Paginación

### 👥 Sistema de Usuarios
- **3 Roles**:
  - Administrador: Acceso completo
  - Líder de Equipo: Gestiona tareas de su equipo
  - Analista: Solo ve y edita sus propias tareas

### 🏢 Equipos de Trabajo
- 5 Equipos predefinidos:
  - CPE (Contabilidad y Presupuesto)
  - Recaudación
  - Registro
  - Fiscalización
  - Cobranza

### 🔐 Autenticación
- Login con usuario y contraseña
- Tokens JWT para sesiones
- Permisos basados en roles

### ⚙️ Panel de Administración
- Gestión de Analistas (CRUD)
- Gestión de Equipos (CRUD)
- Gestión de Usuarios (CRUD)
- Sincronización automática de datos

---

## 💻 Tecnologías Utilizadas

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide Icons

### Backend
- Node.js
- Express
- MySQL / MongoDB / Informix
- JWT Authentication
- CORS

---

## 👤 Usuarios de Prueba

| Usuario | Contraseña | Rol | Descripción |
|---------|------------|-----|-------------|
| admin | admin123 | Administrador | Acceso completo al sistema |
| JCONDOR | 123456 | Administrador | Segundo administrador |
| lider.cpe | 123456 | Líder | Líder del equipo CPE |
| lider.recaudacion | 123456 | Líder | Líder del equipo Recaudación |
| jefferson | 123456 | Analista | Analista del equipo CPE |
| ana | 123456 | Analista | Analista del equipo Recaudación |

---

## 📁 Estructura del Proyecto

```
sistema1/
├── backend/              # Servidor API REST
│   ├── config/          # Configuración de BD
│   ├── database/        # Scripts SQL
│   │   ├── mysql_schema.sql
│   │   └── mysql_seed.sql
│   ├── routes/          # Endpoints API
│   ├── .env            # Configuración (crear desde .env.example)
│   ├── package.json
│   └── server.js
│
├── src/                 # Aplicación React
│   ├── components/     # Componentes React
│   ├── context/        # Context API (Auth)
│   ├── hooks/          # Custom Hooks
│   ├── services/       # Servicios API
│   ├── types.ts        # TypeScript Types
│   └── App.tsx
│
├── instalar.bat        # Script de instalación
├── iniciar.bat         # Script para iniciar sistema
├── importar-bd.bat     # Script para importar BD
└── README.md           # Este archivo
```

---

## 🔧 Comandos Manuales

### Iniciar Backend
```bash
cd backend
npm start
```

### Iniciar Frontend
```bash
npm run dev
```

### Importar Base de Datos
```bash
mysql -u root -p sistema_tareas < backend/database/mysql_schema.sql
mysql -u root -p sistema_tareas < backend/database/mysql_seed.sql
```

---

## 🐛 Solución de Problemas

### El sistema no carga datos de MySQL

**Verificar**:
1. Archivo `src/context/AuthContext.tsx` línea 34:
   ```typescript
   const [usarAPI, setUsarAPI] = useState<boolean>(true);
   ```
   Debe estar en `true`

2. Backend corriendo en http://localhost:3001
3. Contraseña correcta en `backend/.env`

### Error: ERR_CONNECTION_REFUSED

**Solución**: El backend no está corriendo. Ejecutar:
```bash
cd backend
npm start
```

### Error: Access denied for user

**Solución**: Contraseña incorrecta en `backend/.env`. Editar y reiniciar backend.

### Más problemas

Consulta [EJECUTAR_SISTEMA.md](EJECUTAR_SISTEMA.md) para errores comunes y soluciones.

---

## 📊 Base de Datos

### Tablas Principales

**usuarios**
- Usuarios del sistema con roles y permisos

**analistas**
- Analistas asignados a equipos

**equipos**
- Equipos de trabajo con descripciones

**tareas**
- Tareas del sistema con estados y prioridades

### Diagrama Simplificado

```
usuarios (id, username, password, rol, analista_id*, equipo*)
    |
    └── analistas (id, nombre, equipo*)
            |
            ├── equipos (nombre, descripcion)
            |
            └── tareas (id, analista_id*, ticket, titulo, estado_proceso, ...)
```

---

## 🚀 Despliegue en Producción

Para desplegar en producción:

1. **Cambiar contraseñas y JWT_SECRET** en `.env`
2. **Usar PM2** para el backend:
   ```bash
   npm install -g pm2
   pm2 start backend/server.js
   pm2 save
   ```
3. **Compilar frontend**:
   ```bash
   npm run build
   ```
4. **Servir con Nginx/Apache** los archivos de `dist/`

---

## 📄 Licencia

Proyecto privado de uso interno.

---

## 📞 Soporte

Para problemas o dudas, consulta la documentación en la carpeta del proyecto:
- GUIA_DESPLIEGUE.md
- DATABASE_README.md
- EJECUTAR_SISTEMA.md
- SINCRONIZACION_DATOS.md

---

## 🎉 ¡Listo para Usar!

El sistema está completamente funcional y listo para producción. Solo necesitas:
1. Instalar Node.js
2. Ejecutar `instalar.bat`
3. Ejecutar `importar-bd.bat`
4. Configurar contraseña en `backend\.env`
5. Ejecutar `iniciar.bat`

¡Disfruta del sistema! 🚀
