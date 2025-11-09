# Ejemplos de Uso y Casos Prácticos

## Caso 1: Crear Nueva Tarea de Alta Prioridad

### Escenario
Un cliente reporta un error crítico en producción que debe atenderse inmediatamente.

### Pasos
1. Click en "Nueva Tarea"
2. Completar formulario:
   - **Analista**: AU50 - Luis
   - **Ticket**: I-1234567
   - **Título**: Error crítico en módulo de facturación
   - **Estado del Proceso**: Iniciado
   - **Estado de Solución**: En Análisis
   - **Prioridad**: Alta
   - **Orden**: 1
   - **Fecha Proyectada**: Hoy + 2 días
   - **Comentario**: Reportado por cliente VIP, atención urgente

3. Click en "Crear Tarea"

### Resultado
- La tarea aparece en la primera posición (prioridad Alta)
- Se puede filtrar rápidamente por analista "Luis"
- El estado "Iniciado" permite actualizar el progreso

## Caso 2: Flujo Completo de una Tarea

### Paso 1: Asignación Inicial
```
Analista: RM26 - Jefferson
Ticket: I-1230500
Título: Optimizar consulta de reportes
Estado del Proceso: Asignado
Estado de Solución: Por Iniciar (automático)
Prioridad: Media
Orden: 3
Fecha Proyectada: 15/04/2025
```

### Paso 2: Inicio del Trabajo
Click en editar (✏️) y cambiar:
```
Estado del Proceso: Iniciado
Estado de Solución: En Análisis
Comentario: Revisando queries lentas
```

### Paso 3: Identificación del Problema
Click en editar (✏️) y cambiar:
```
Estado de Solución: Raíz Identificada
Comentario: Índice faltante en tabla usuarios
```

### Paso 4: Implementación
Click en editar (✏️) y cambiar:
```
Estado de Solución: Pase / Solución en Ejecución
Comentario: Aplicando índices, testing en QA
```

### Paso 5: Completado
Click en editar (✏️) y cambiar:
```
Estado del Proceso: Atendido
Estado de Solución: (se limpia automáticamente)
Orden: (se limpia automáticamente)
Comentario: Solución aplicada, rendimiento mejoró 80%
```

## Caso 3: Gestión de Múltiples Tareas Urgentes

### Escenario
Se reciben 5 incidentes críticos el mismo día.

### Estrategia
1. Crear todas las tareas con **Prioridad: Alta**
2. Usar campo **Orden** para priorizar:
   - Orden 1: Más urgente
   - Orden 2-5: Según criticidad

3. Distribuir entre analistas disponibles
4. Filtrar por "Alta" para ver solo urgentes
5. Actualizar estados conforme se avanza

### Ejemplo de Distribución
```
Tarea 1: Luis (Orden 1) - Sistema de pagos caído
Tarea 2: Ana (Orden 2) - Error en login
Tarea 3: Omar (Orden 3) - Datos no se guardan
Tarea 4: Laura (Orden 4) - Reporte no genera
Tarea 5: Jefferson (Orden 5) - Lentitud general
```

## Caso 4: Búsqueda Rápida

### Escenario 1: Buscar por Número de Ticket
```
Búsqueda General: "I-1230412"
```
Resultado: Solo la tarea con ese ticket

### Escenario 2: Buscar Tareas de un Cliente
```
Búsqueda General: "cliente ABC"
```
Resultado: Todas las tareas que mencionen "cliente ABC" en título o comentario

### Escenario 3: Buscar Errores Específicos
```
Búsqueda General: "PDT 601"
```
Resultado: Todas las tareas relacionadas con PDT 601

## Caso 5: Uso de Filtros Combinados

### Escenario
Ver todas las tareas de prioridad alta que están iniciadas y asignadas a Luis.

### Configuración de Filtros
```
Filtro por Analista: AU50 - Luis
Filtro por Estado del Proceso: Iniciado
Filtro por Prioridad: Alta
```

### Resultado
Solo tareas que cumplan TODAS las condiciones

## Caso 6: Seguimiento Semanal

### Lunes - Planificación
1. Filtrar por Estado: "Asignado"
2. Revisar todas las tareas pendientes
3. Priorizar y asignar órdenes
4. Distribuir entre analistas

### Miércoles - Revisión
1. Filtrar por Estado: "Iniciado"
2. Revisar progreso
3. Actualizar estados de solución
4. Ajustar prioridades si es necesario

### Viernes - Cierre
1. Filtrar por Estado: "Atendido"
2. Revisar tareas completadas
3. Verificar comentarios finales
4. Preparar reporte semanal

## Caso 7: Gestión de Tareas Bloqueadas

### Escenario
Una tarea está detenida esperando respuesta de terceros.

### Acción
1. Editar tarea
2. Cambiar:
   ```
   Estado del Proceso: Iniciado
   Estado de Solución: Detenido
   Comentario: Esperando respuesta de proveedor X
   ```
3. Ajustar fecha proyectada si es necesario

### Seguimiento
1. Usar búsqueda: "Detenido"
2. Revisar diariamente tareas bloqueadas
3. Actualizar cuando se desbloqueen

## Caso 8: Reporte de Tareas por Analista

### Paso 1: Filtrar por Analista
```
Filtro por Analista: RM26 - Jefferson
```

### Paso 2: Revisar Estadísticas
- Total de tareas asignadas
- Cuántas están en cada estado
- Prioridades pendientes
- Fechas próximas a vencer

### Paso 3: Exportar (Futura implementación)
- Tomar captura de pantalla
- O copiar datos manualmente

## Caso 9: Gestión de Fechas de Vencimiento

### Escenario
Identificar tareas que vencen pronto.

### Método Manual (Actual)
1. Revisar columna "Fecha Proyectada"
2. Buscar fechas cercanas a hoy
3. Priorizar según urgencia

### Mejora Sugerida
Implementar:
- Indicador visual de fechas vencidas (rojo)
- Indicador de fechas próximas a vencer (amarillo)
- Ordenamiento adicional por fecha

## Caso 10: Transición de Estados Correcta

### ✅ Flujo Correcto
```
Asignado (Por Iniciar)
    ↓
Iniciado (En Análisis)
    ↓
Iniciado (Raíz Identificada)
    ↓
Iniciado (Pase / Solución en Ejecución)
    ↓
Atendido (vacío)
```

### ❌ Errores Comunes a Evitar

**Error 1**: Dejar Orden vacío en tarea Asignada
- El sistema lo permite, pero dificulta priorización

**Error 2**: Saltar estados de solución
- Es válido, pero se pierde trazabilidad

**Error 3**: Cambiar a Atendido sin completar
- Verificar que esté realmente terminado

## Mejores Prácticas

### Nomenclatura de Tickets
```
✅ Bueno: I-1230412, JIRA-543, REQ-789
❌ Malo: ticket1, abc, 123
```

### Títulos Descriptivos
```
✅ Bueno: "Error en módulo de pagos - timeout al procesar"
❌ Malo: "Error", "Problema", "Revisar"
```

### Comentarios Útiles
```
✅ Bueno: "Solución aplicada, verificar en producción el 20/03"
❌ Malo: "Ok", "Listo", "Hecho"
```

### Uso de Prioridades
- **Alta**: Solo para incidentes críticos o urgencias reales
- **Media**: Tareas importantes con tiempo razonable
- **Baja**: Mejoras, optimizaciones, tareas no urgentes

### Actualización de Estados
- Actualizar diariamente el estado de las tareas
- Dejar comentarios en cada cambio significativo
- Cambiar a "Atendido" solo cuando esté 100% completo

## Consejos de Productividad

1. **Use filtros para enfocarse**: Filtre solo las tareas que va a trabajar hoy

2. **Mantenga el orden actualizado**: Cambie el número de orden según cambian las prioridades

3. **Aproveche la búsqueda**: Es más rápido buscar que navegar páginas

4. **Documente en comentarios**: Los comentarios son su historial de trabajo

5. **Revise tareas atendidas**: Aprenda de trabajos completados para mejorar estimaciones

## Plantillas de Uso

### Plantilla: Bug Reportado
```
Ticket: [ID del sistema de tickets]
Título: Bug - [Descripción breve]
Estado del Proceso: Asignado
Prioridad: [Según severidad]
Orden: [Según urgencia]
Comentario: Reportado por [quién], afecta a [usuarios/módulo]
```

### Plantilla: Nueva Funcionalidad
```
Ticket: [ID del sistema de tickets]
Título: Feature - [Descripción breve]
Estado del Proceso: Asignado
Prioridad: Media
Comentario: Solicitado por [departamento/cliente]
```

### Plantilla: Mantenimiento
```
Ticket: MANT-[ID]
Título: Mantenimiento - [Descripción]
Estado del Proceso: Asignado
Prioridad: Baja
Comentario: Mantenimiento preventivo/correctivo
```

---

**Recuerde**: La consistencia en el uso del sistema es clave para un seguimiento efectivo de tareas.
