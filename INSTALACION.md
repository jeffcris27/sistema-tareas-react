# Guía de Instalación y Ejecución

## Requisitos Previos

Asegúrate de tener instalado en tu sistema:
- **Node.js** (versión 16 o superior)
- **npm** (viene incluido con Node.js)

## Pasos de Instalación

### 1. Instalar Node.js (si no lo tienes)

Descarga e instala Node.js desde: https://nodejs.org/

Verifica la instalación:
```bash
node --version
npm --version
```

### 2. Instalar Dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Este comando instalará todas las dependencias necesarias:
- React y React DOM
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (iconos)

### 3. Ejecutar la Aplicación

#### Modo Desarrollo

Para ejecutar la aplicación en modo desarrollo con hot-reload:

```bash
npm run dev
```

La aplicación estará disponible en: http://localhost:5173

#### Compilar para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`.

#### Vista Previa de Producción

Para previsualizar la versión de producción:

```bash
npm run preview
```

## Solución de Problemas

### Error: "Cannot find module"

Si obtienes errores de módulos no encontrados, ejecuta:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Puerto 5173 ocupado

Si el puerto está ocupado, Vite usará automáticamente el siguiente puerto disponible (5174, 5175, etc.).

### Errores de TypeScript

Asegúrate de que todos los archivos TypeScript estén correctamente guardados y ejecuta:

```bash
npm run build
```

Esto mostrará todos los errores de TypeScript que necesiten corrección.

## Uso de la Aplicación

### Crear Nueva Tarea

1. Click en el botón "Nueva Tarea" (esquina superior derecha)
2. Completa el formulario con los datos requeridos
3. Click en "Crear Tarea"

### Editar Tarea

1. Click en el icono de lápiz (✏️) en la fila de la tarea
2. Modifica los campos necesarios
3. Click en "Guardar Cambios"

### Eliminar Tarea

1. Click en el icono de basura (🗑️) en la fila de la tarea
2. Confirma la eliminación

### Filtrar Tareas

- Usa los selectores en la parte superior para filtrar por:
  - Analista
  - Estado del Proceso
  - Estado de Solución
  - Prioridad
- Usa el campo "Búsqueda General" para buscar en todos los campos

### Navegación

- Usa los botones de paginación en la parte inferior
- Cada página muestra 20 tareas
- Las tareas se ordenan automáticamente por prioridad (Alta > Media > Baja)

## Características Especiales

### Estados Dependientes

El sistema maneja automáticamente los estados dependientes:

- **Estado del Proceso: Asignado**
  - Estado de Solución se establece en "Por Iniciar"

- **Estado del Proceso: Iniciado**
  - Estado de Solución puede ser: En Análisis, Raíz Identificada, Pase / Solución en Ejecución, Detenido

- **Estado del Proceso: Atendido**
  - Estado de Solución se limpia
  - El campo Orden se limpia y se bloquea

### Validaciones

- **Ticket**: Máximo 20 caracteres (requerido)
- **Título**: Máximo 100 caracteres (requerido)
- **Comentario**: Máximo 100 caracteres
- **Orden**: Debe estar entre 1 y 100

### Persistencia de Datos

⚠️ **IMPORTANTE**: Los datos se almacenan en memoria y se perderán al recargar la página.

Para implementar persistencia, considera:
- LocalStorage del navegador
- Base de datos backend (MongoDB, PostgreSQL, etc.)
- API REST

## Próximos Pasos Sugeridos

1. **Persistencia de Datos**: Implementar almacenamiento en LocalStorage o backend
2. **Autenticación**: Agregar sistema de login
3. **Exportación**: Permitir exportar tareas a Excel/PDF
4. **Notificaciones**: Alertas para fechas próximas
5. **Historial**: Registro de cambios en las tareas
6. **Archivos Adjuntos**: Permitir subir documentos

## Contacto y Soporte

Para reportar problemas o sugerir mejoras, documenta:
- Descripción del problema
- Pasos para reproducirlo
- Capturas de pantalla (si aplica)
- Versión del navegador
