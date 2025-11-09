# Guía Rápida de Inicio

## Instalación Rápida

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar aplicación
npm run dev
```

## Comandos Principales

```bash
# Desarrollo
npm run dev          # Ejecuta servidor de desarrollo

# Producción
npm run build        # Compila para producción
npm run preview      # Vista previa de producción
```

## Estructura de Archivos

```
sistema1/
│
├── src/
│   ├── components/          # Componentes React
│   │   ├── Filtros.tsx     # Sistema de filtros
│   │   ├── TablaTask.tsx   # Tabla de tareas
│   │   ├── ModalTarea.tsx  # Modal crear/editar
│   │   └── Paginacion.tsx  # Controles de paginación
│   │
│   ├── App.tsx             # Componente principal
│   ├── types.ts            # Definiciones TypeScript
│   ├── data.ts             # Datos iniciales
│   ├── main.tsx            # Punto de entrada
│   └── index.css           # Estilos globales
│
├── public/                  # Archivos estáticos
├── index.html              # HTML principal
├── package.json            # Dependencias
├── vite.config.ts          # Configuración Vite
├── tailwind.config.js      # Configuración Tailwind
└── tsconfig.json           # Configuración TypeScript
```

## Funcionalidades Principales

### ✅ Gestión de Tareas
- Crear nuevas tareas
- Editar tareas existentes
- Eliminar tareas

### ✅ Filtros
- Por Analista
- Por Estado del Proceso
- Por Estado de Solución
- Por Prioridad
- Búsqueda general

### ✅ Características
- Paginación (20 tareas por página)
- Ordenamiento automático por prioridad
- Estados dependientes
- Validaciones completas
- Diseño responsive

## Propiedades de Tareas

| Campo | Tipo | Máximo | Requerido |
|-------|------|--------|-----------|
| Analista | Selección | 30 chars | Sí |
| Ticket | Alfanumérico | 20 chars | Sí |
| Título | Texto | 100 chars | Sí |
| Estado del Proceso | Selección | - | Sí |
| Estado de Solución | Selección* | - | No |
| Prioridad | Selección | - | Sí |
| Orden | Número | 1-100 | No |
| Fecha Proyectada | Fecha | - | Sí |
| Comentario | Texto | 100 chars | No |

\* *Dependiente del Estado del Proceso*

## Estados del Proceso

### Asignado
- Estado de Solución: "Por Iniciar"
- Orden: Disponible

### Iniciado
- Estado de Solución: En Análisis, Raíz Identificada, Pase/Solución en Ejecución, Detenido
- Orden: Disponible

### Atendido
- Estado de Solución: Vacío
- Orden: Vacío (bloqueado)

## Prioridades y Colores

- 🔴 **Alta**: Rojo (se muestra primero)
- 🟡 **Media**: Amarillo (se muestra segundo)
- 🟢 **Baja**: Verde (se muestra último)

## Atajos y Consejos

### Navegación Rápida
- Use los filtros para encontrar tareas específicas
- La búsqueda general busca en todos los campos
- Los filtros se combinan (AND lógico)

### Edición Rápida
- Click en lápiz (✏️) para editar
- Click en basura (🗑️) para eliminar
- Todos los cambios requieren confirmación

### Mejores Prácticas
1. Use tickets únicos e identificables
2. Mantenga los títulos concisos y descriptivos
3. Actualice el estado del proceso regularmente
4. Use comentarios para información adicional
5. Establezca fechas realistas

## Solución Rápida de Problemas

### No se ve nada después de npm run dev
- Verifica que el puerto 5173 esté libre
- Revisa la consola por errores
- Asegúrate de que todas las dependencias estén instaladas

### Errores de TypeScript
```bash
npm run build
```
Esto mostrará todos los errores

### Resetear el proyecto
```bash
rm -rf node_modules package-lock.json
npm install
```

## URLs Útiles

- **Desarrollo**: http://localhost:5173
- **Documentación React**: https://react.dev
- **Documentación TypeScript**: https://www.typescriptlang.org/docs
- **Documentación Tailwind**: https://tailwindcss.com/docs
- **Lucide Icons**: https://lucide.dev

## Próximos Pasos

1. ✅ Instalar dependencias
2. ✅ Ejecutar aplicación
3. ✅ Crear algunas tareas de prueba
4. ✅ Probar filtros y búsqueda
5. ✅ Familiarizarse con estados dependientes
6. 📝 Implementar persistencia de datos
7. 📝 Agregar más analistas
8. 📝 Personalizar estilos

## Documentación Completa

- [README.md](README.md) - Descripción general
- [INSTALACION.md](INSTALACION.md) - Guía detallada de instalación
- [FUNCIONALIDADES.md](FUNCIONALIDADES.md) - Documentación técnica completa

---

**¡Listo para empezar!** 🚀
