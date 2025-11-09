# Sistema de Gestión de Tareas

Una aplicación moderna de gestión de tareas al estilo ClickUp, desarrollada con React, TypeScript y Tailwind CSS.

## Características Principales

### Vista de Tablero
- Tabla con 9 columnas configurables
- Diseño limpio y profesional
- Interfaz responsive

### Propiedades de Tareas

1. **Registro del Analista**: Selección desde lista de personas (máx. 30 caracteres)
2. **Número de Ticket**: Código único de la tarea (máx. 20 caracteres)
3. **Título**: Descripción breve (máx. 100 caracteres)
4. **Estado del Proceso**:
   - Asignado
   - Iniciado
   - Atendido
5. **Estado de Solución**: Dependiente del estado del proceso
   - Por Iniciar (solo cuando está Asignado)
   - En Análisis, Raíz Identificada, Pase / Solución en Ejecución, Detenido (solo cuando está Iniciado)
   - Vacío (cuando está Atendido)
6. **Prioridad**: Baja (verde), Media (amarillo), Alta (rojo)
7. **Orden**: Número del 1-100 (bloqueado cuando está Atendido)
8. **Fecha Proyectada**: Selector de calendario
9. **Comentario**: Información adicional (máx. 100 caracteres)

### Funcionalidades

- Crear, editar y eliminar tareas
- Filtros por:
  - Analista
  - Estado del Proceso
  - Estado de Solución
  - Prioridad
- Búsqueda general en todos los campos
- Paginación de 20 tareas por página
- Ordenamiento automático por prioridad (Alta > Media > Baja)
- Validaciones completas de formularios
- Estados dependientes entre campos

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de producción
npm run preview
```

## Estructura del Proyecto

```
sistema1/
├── src/
│   ├── components/
│   │   ├── Filtros.tsx
│   │   ├── TablaTask.tsx
│   │   ├── ModalTarea.tsx
│   │   └── Paginacion.tsx
│   ├── App.tsx
│   ├── types.ts
│   ├── data.ts
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Tecnologías Utilizadas

- **React 18**: Biblioteca de UI
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Framework de estilos
- **Vite**: Build tool y dev server
- **Lucide React**: Iconos modernos

## Reglas de Negocio

### Estados Dependientes

- **Asignado** → Estado de Solución: "Por Iniciar"
- **Iniciado** → Estado de Solución: "En Análisis", "Raíz Identificada", "Pase / Solución en Ejecución", "Detenido"
- **Atendido** → Estado de Solución: Vacío, Orden: Vacío

### Validaciones

- Ticket: Máximo 20 caracteres, requerido
- Título: Máximo 100 caracteres, requerido
- Comentario: Máximo 100 caracteres
- Orden: Entre 1 y 100, bloqueado si estado es "Atendido"

### Ordenamiento

Las tareas se ordenan automáticamente por prioridad:
1. Alta (rojo)
2. Media (amarillo)
3. Baja (verde)

## Uso

1. **Crear Tarea**: Click en "Nueva Tarea"
2. **Editar Tarea**: Click en el icono de lápiz
3. **Eliminar Tarea**: Click en el icono de basura
4. **Filtrar**: Use los selectores en la parte superior
5. **Buscar**: Use el campo de búsqueda general
6. **Navegar**: Use los botones de paginación

## Autor

Sistema desarrollado siguiendo las especificaciones del modelo de interfaz proporcionado.
