# Documentación de Funcionalidades

## 1. Vista de Tablero

### Tabla con 9 Columnas

La aplicación muestra una tabla con las siguientes columnas:

1. **Acciones** (icono): Botones de editar y eliminar
2. **Registro del Analista**: ID y nombre del analista asignado
3. **Ticket**: Código único identificador de la tarea
4. **Título**: Descripción breve de la tarea
5. **Estado del Proceso**: Estado actual del proceso
6. **Estado de Solución**: Subestado dependiente del proceso
7. **Prioridad**: Nivel de importancia (con colores)
8. **Orden**: Número de orden (1-100)
9. **Fecha Proyectada de Atención**: Fecha objetivo
10. **Comentario**: Observaciones adicionales

### Características de la Tabla

- **Scroll horizontal**: Para dispositivos pequeños
- **Hover effects**: Resalta la fila al pasar el mouse
- **Responsive**: Se adapta a diferentes tamaños de pantalla
- **Ordenamiento automático**: Por prioridad (Alta > Media > Baja)

## 2. Propiedades de Tareas

### 1. Registro y Nombre del Analista

- **Tipo**: Campo de selección (dropdown)
- **Máximo**: 30 caracteres
- **Requerido**: Sí
- **Fuente**: Lista predefinida de analistas
- **Formato**: "ID - Nombre" (Ej: "RM26 - Jefferson")

**Analistas disponibles:**
- RM26 - Jefferson
- AZ01 - Ana
- AU50 - Luis
- OM10 - Omar
- PQ25 - Laura

### 2. Número de Ticket

- **Tipo**: Alfanumérico
- **Máximo**: 20 caracteres
- **Requerido**: Sí
- **Formato**: Libre (Ej: "I-1230412")
- **Función**: Identificador único de la tarea

### 3. Título

- **Tipo**: Texto
- **Máximo**: 100 caracteres
- **Requerido**: Sí
- **Contador**: Muestra caracteres usados/disponibles
- **Función**: Descripción breve de la tarea

### 4. Estado del Proceso

- **Tipo**: Campo de selección
- **Requerido**: Sí
- **Opciones**:
  - **Asignado**: Tarea asignada pero no iniciada
  - **Iniciado**: Tarea en progreso
  - **Atendido**: Tarea completada

**Comportamiento especial:**
- Al seleccionar "Asignado" → Estado de Solución = "Por Iniciar"
- Al seleccionar "Iniciado" → Habilita opciones de Estado de Solución
- Al seleccionar "Atendido" → Estado de Solución = "" y Orden = null

### 5. Estado de Solución

- **Tipo**: Campo de selección dependiente
- **Dependencia**: Estado del Proceso

**Opciones según Estado del Proceso:**

| Estado del Proceso | Opciones de Estado de Solución |
|-------------------|-------------------------------|
| Asignado | Por Iniciar |
| Iniciado | En Análisis, Raíz Identificada, Pase / Solución en Ejecución, Detenido |
| Atendido | (vacío) |

### 6. Prioridad

- **Tipo**: Campo de selección
- **Requerido**: Sí
- **Opciones**:
  - **Baja** (verde): bg-green-100, text-green-800
  - **Media** (amarillo): bg-yellow-100, text-yellow-800
  - **Alta** (rojo): bg-red-100, text-red-800

**Ordenamiento:**
- Las tareas se ordenan automáticamente: Alta > Media > Baja
- Este orden se mantiene en todas las vistas y filtros

### 7. Orden

- **Tipo**: Numérico
- **Rango**: 1 a 100
- **Requerido**: No
- **Bloqueado**: Cuando Estado del Proceso = "Atendido"
- **Función**: Priorización manual dentro de cada nivel de prioridad

### 8. Fecha Proyectada de Atención

- **Tipo**: Selector de fecha (calendario)
- **Requerido**: Sí
- **Formato mostrado**: DD/MM/YYYY
- **Formato almacenado**: YYYY-MM-DD
- **Función**: Fecha objetivo para completar la tarea

### 9. Comentario

- **Tipo**: Texto (textarea)
- **Máximo**: 100 caracteres
- **Requerido**: No
- **Contador**: Muestra caracteres usados/disponibles
- **Función**: Información adicional sobre la tarea

## 3. Gestión de Tareas

### Crear Nueva Tarea

1. Click en botón "Nueva Tarea"
2. Se abre modal con formulario vacío
3. Completar campos requeridos
4. Click en "Crear Tarea"
5. Validaciones automáticas
6. Tarea se agrega a la lista

### Editar Tarea Existente

1. Click en icono de lápiz (✏️)
2. Se abre modal con datos precargados
3. Modificar campos necesarios
4. Click en "Guardar Cambios"
5. Validaciones automáticas
6. Tarea se actualiza en la lista

### Eliminar Tarea

1. Click en icono de basura (🗑️)
2. Confirmación de eliminación
3. Tarea se elimina de la lista

## 4. Sistema de Filtros

### Filtro por Analista

- **Tipo**: Dropdown
- **Opciones**: Todos + Lista de analistas
- **Efecto**: Muestra solo tareas del analista seleccionado

### Filtro por Estado del Proceso

- **Tipo**: Dropdown
- **Opciones**: Todos + Asignado, Iniciado, Atendido
- **Efecto**: Muestra solo tareas con ese estado

### Filtro por Estado de Solución

- **Tipo**: Dropdown
- **Opciones**: Todos + Estados disponibles
- **Efecto**: Muestra solo tareas con ese estado de solución

### Filtro por Prioridad

- **Tipo**: Dropdown
- **Opciones**: Todos + Baja, Media, Alta
- **Efecto**: Muestra solo tareas con esa prioridad

### Búsqueda General

- **Tipo**: Campo de texto
- **Busca en**: Ticket, Título, Analista, Comentario
- **Modo**: Case-insensitive (no distingue mayúsculas)
- **Efecto**: Filtra tareas que coincidan en cualquier campo

**Comportamiento de filtros:**
- Los filtros se aplican en conjunto (AND lógico)
- Al cambiar filtros, la paginación se resetea a página 1
- Los filtros no afectan el ordenamiento por prioridad

## 5. Paginación

### Configuración

- **Tareas por página**: 20
- **Ordenamiento**: Automático por prioridad
- **Reseteo**: Al cambiar filtros vuelve a página 1

### Controles

- **Botón Anterior**: Retrocede una página
- **Números de página**: Navegación directa
- **Botón Siguiente**: Avanza una página
- **Puntos suspensivos**: Indica páginas ocultas

### Funcionalidades

- Deshabilita botones en límites (primera/última página)
- Muestra rango de páginas visible
- Resalta página actual
- Calcula total de páginas automáticamente

## 6. Validaciones

### Validaciones de Formulario

| Campo | Validación |
|-------|------------|
| Analista | Requerido, debe seleccionar de la lista |
| Ticket | Requerido, máximo 20 caracteres |
| Título | Requerido, máximo 100 caracteres |
| Estado del Proceso | Requerido |
| Prioridad | Requerido |
| Orden | Opcional, rango 1-100, bloqueado si Atendido |
| Fecha Proyectada | Requerido, formato válido |
| Comentario | Opcional, máximo 100 caracteres |

### Mensajes de Error

- Se muestran como alerts
- Detienen el proceso de guardado
- Indican claramente el problema

## 7. Lógica de Estados Dependientes

### Flujo de Estados

```
Asignado (Por Iniciar)
    ↓
Iniciado (En Análisis → Raíz Identificada → Pase/Solución en Ejecución)
    ↓
Atendido (vacío)
```

### Reglas Automáticas

1. **Asignado**:
   - Estado de Solución = "Por Iniciar"
   - Orden disponible

2. **Iniciado**:
   - Estado de Solución = Una de 4 opciones
   - Orden disponible

3. **Atendido**:
   - Estado de Solución = "" (vacío)
   - Orden = null (vacío y bloqueado)

### Implementación

```typescript
if (estadoProceso === 'Asignado') {
  estadoSolucion = 'Por Iniciar';
} else if (estadoProceso === 'Atendido') {
  estadoSolucion = '';
  orden = null;
} else if (estadoProceso === 'Iniciado') {
  estadoSolucion = 'En Análisis'; // Por defecto
}
```

## 8. Diseño y UX

### Colores de Prioridad

- **Alta**: Rojo (#FEE2E2 fondo, #991B1B texto)
- **Media**: Amarillo (#FEF3C7 fondo, #92400E texto)
- **Baja**: Verde (#D1FAE5 fondo, #065F46 texto)

### Iconos

- **Crear**: Plus
- **Editar**: Pencil
- **Eliminar**: Trash2
- **Buscar**: Search
- **Voz**: Mic
- **Navegación**: ChevronLeft, ChevronRight

### Animaciones

- Hover en filas de tabla
- Transiciones en botones
- Fade in/out de modales
- Smooth scroll

### Responsive

- **Desktop**: Vista completa con todas las columnas
- **Tablet**: Scroll horizontal en tabla
- **Mobile**: Filtros en columna, tabla con scroll

## 9. Mejoras Futuras Sugeridas

1. **Persistencia**: LocalStorage o backend
2. **Drag & Drop**: Reordenar tareas
3. **Exportación**: Excel, PDF, CSV
4. **Gráficos**: Dashboard con estadísticas
5. **Notificaciones**: Alertas de fechas
6. **Historial**: Log de cambios
7. **Archivos**: Adjuntar documentos
8. **Comentarios**: Sistema de comentarios múltiples
9. **Etiquetas**: Tags personalizados
10. **Asignación múltiple**: Varios analistas por tarea
