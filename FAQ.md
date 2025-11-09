# Preguntas Frecuentes (FAQ)

## Instalación y Configuración

### ¿Qué necesito para ejecutar este proyecto?
- Node.js versión 16 o superior
- npm (viene incluido con Node.js)
- Un navegador moderno (Chrome, Firefox, Edge, Safari)
- Un editor de código (recomendado: VS Code)

### ¿Cómo instalo Node.js?
1. Ve a https://nodejs.org/
2. Descarga la versión LTS (Long Term Support)
3. Ejecuta el instalador
4. Verifica con: `node --version` y `npm --version`

### ¿Qué hago si `npm install` falla?
```bash
# 1. Elimina node_modules y package-lock.json
rm -rf node_modules package-lock.json

# 2. Limpia caché de npm
npm cache clean --force

# 3. Reinstala
npm install
```

### ¿En qué puerto se ejecuta la aplicación?
Por defecto en el puerto **5173**. Si está ocupado, Vite usará automáticamente el siguiente disponible (5174, 5175, etc.).

---

## Funcionalidades

### ¿Por qué no puedo cambiar el campo Orden cuando el estado es Atendido?
Es por diseño. Según los requisitos, cuando una tarea está **Atendida**, el campo Orden debe quedar vacío y bloqueado.

### ¿Por qué el Estado de Solución cambia automáticamente?
Los estados están relacionados:
- **Asignado** → Solo puede tener "Por Iniciar"
- **Iniciado** → Puede tener varios estados de análisis/solución
- **Atendido** → Debe estar vacío

Esta es la lógica de negocio requerida.

### ¿Cómo funcionan los filtros?
Los filtros se aplican en conjunto (operación AND):
- Si seleccionas Analista "Luis" Y Prioridad "Alta"
- Solo verás tareas de Luis con prioridad Alta
- Usa "Todos" para desactivar un filtro específico

### ¿La búsqueda general distingue mayúsculas?
No, la búsqueda es **case-insensitive** (no distingue mayúsculas de minúsculas).

### ¿En qué campos busca la búsqueda general?
Busca en:
- Número de Ticket
- Título
- Nombre del Analista
- Comentario

### ¿Cómo se ordenan las tareas?
Se ordenan automáticamente por prioridad:
1. Alta (primero)
2. Media
3. Baja (último)

Este orden se mantiene siempre, incluso con filtros activos.

### ¿Cuántas tareas se muestran por página?
**20 tareas por página**, según los requisitos.

---

## Validaciones y Límites

### ¿Cuáles son los límites de caracteres?
- **Analista**: 30 caracteres (nombre)
- **Ticket**: 20 caracteres
- **Título**: 100 caracteres
- **Comentario**: 100 caracteres
- **Orden**: Número entre 1 y 100

### ¿Qué campos son requeridos?
- Analista ✅
- Ticket ✅
- Título ✅
- Estado del Proceso ✅
- Prioridad ✅
- Fecha Proyectada ✅

Los demás son opcionales.

### ¿Puedo crear dos tareas con el mismo ticket?
Sí, actualmente el sistema lo permite. Si necesitas evitarlo, deberías agregar validación personalizada.

---

## Datos y Persistencia

### ¿Los datos se guardan?
**No**, actualmente los datos solo se almacenan en memoria y se pierden al recargar la página.

### ¿Cómo puedo hacer que los datos persistan?
Opciones:

**Opción 1: LocalStorage (Simple)**
```typescript
// Al cambiar tareas
useEffect(() => {
  localStorage.setItem('tareas', JSON.stringify(tareas));
}, [tareas]);

// Al iniciar
const [tareas, setTareas] = useState<Tarea[]>(() => {
  const saved = localStorage.getItem('tareas');
  return saved ? JSON.parse(saved) : tareasIniciales;
});
```

**Opción 2: Backend (Robusto)**
- Crear API REST con Node.js/Express
- Base de datos (MongoDB, PostgreSQL)
- Modificar handlers para hacer fetch/axios calls

### ¿Cómo agrego más analistas?
Edita el archivo [src/data.ts](src/data.ts):
```typescript
export const analistas: Analista[] = [
  { id: 'RM26', nombre: 'Jefferson' },
  { id: 'AZ01', nombre: 'Ana' },
  // Agrega más aquí
  { id: 'XX00', nombre: 'NuevoAnalista' },
];
```

---

## Personalización

### ¿Cómo cambio los colores de las prioridades?
Edita [src/components/TablaTask.tsx](src/components/TablaTask.tsx#L13):
```typescript
const getPrioridadColor = (prioridad: Prioridad): string => {
  switch (prioridad) {
    case 'Alta':
      return 'bg-red-100 text-red-800'; // Cambia aquí
    // ...
  }
};
```

### ¿Cómo cambio el número de tareas por página?
Edita [src/App.tsx](src/App.tsx):
```typescript
const tareasPorPagina = 20; // Cambia este número
```

### ¿Cómo agrego más estados de proceso?
1. Edita [src/types.ts](src/types.ts):
```typescript
export type EstadoProceso = 'Asignado' | 'Iniciado' | 'Atendido' | 'NuevoEstado';
```

2. Actualiza la lógica en [src/App.tsx](src/App.tsx) y [src/components/ModalTarea.tsx](src/components/ModalTarea.tsx)

### ¿Puedo agregar más campos a las tareas?
Sí, pero requiere modificar:
1. **types.ts**: Agregar campo a interface Tarea
2. **data.ts**: Agregar campo a datos iniciales
3. **TablaTask.tsx**: Agregar columna a la tabla
4. **ModalTarea.tsx**: Agregar input al formulario

---

## Problemas Comunes

### La aplicación no carga
1. Verifica que `npm install` se ejecutó correctamente
2. Revisa la consola del navegador (F12) por errores
3. Asegúrate de estar en la carpeta correcta
4. Verifica que el puerto esté libre

### Los estilos no se aplican
1. Asegúrate de que Tailwind está configurado correctamente
2. Verifica que `index.css` importa Tailwind:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
3. Reinicia el servidor de desarrollo

### Los iconos no aparecen
Verifica que `lucide-react` está instalado:
```bash
npm list lucide-react
```

Si no está, instálalo:
```bash
npm install lucide-react
```

### Error de TypeScript
Ejecuta el build para ver todos los errores:
```bash
npm run build
```

Los errores de TypeScript se mostrarán en detalle.

### El modal no se cierra
Asegúrate de hacer click en:
- El botón "Cancelar"
- El botón "X" en la esquina
- (El fondo oscuro NO cierra el modal por diseño)

---

## Desarrollo

### ¿Cómo compilo para producción?
```bash
npm run build
```
Los archivos se generan en la carpeta `dist/`

### ¿Cómo pruebo la versión de producción?
```bash
npm run build
npm run preview
```

### ¿Puedo usar este proyecto en producción?
Sí, pero considera:
1. Implementar persistencia de datos
2. Agregar autenticación/autorización
3. Validaciones del lado del servidor
4. Manejo de errores robusto
5. Testing (unit, integration, e2e)
6. Logging y monitoreo

### ¿Cómo agrego tests?
1. Instala dependencias:
```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

2. Crea archivos de test:
```typescript
// src/App.test.tsx
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app title', () => {
  render(<App />);
  expect(screen.getByText(/Sistema de Gestión de Tareas/i)).toBeInTheDocument();
});
```

3. Agrega script en package.json:
```json
"scripts": {
  "test": "vitest"
}
```

---

## Mejoras Futuras

### ¿Qué funcionalidades podrían agregarse?

**Alta Prioridad:**
- Persistencia de datos (LocalStorage o Backend)
- Exportación a Excel/PDF/CSV
- Autenticación de usuarios

**Media Prioridad:**
- Dashboard con gráficos
- Notificaciones de fechas
- Historial de cambios
- Archivos adjuntos

**Baja Prioridad:**
- Drag & drop para reordenar
- Vista de calendario
- Vista Kanban
- Temas personalizables
- Modo oscuro

### ¿Cómo contribuyo al proyecto?
Si quieres agregar funcionalidades:
1. Crea una rama nueva
2. Implementa tu feature
3. Prueba exhaustivamente
4. Documenta los cambios
5. (Si es un proyecto compartido) Crea un Pull Request

---

## Rendimiento

### ¿Es rápida la aplicación?
Sí, para uso normal (hasta ~1000 tareas). Para más:
- Considera virtualización de tabla (react-window)
- Implementa paginación del lado del servidor
- Usa React.memo para componentes

### ¿Cuántas tareas puede manejar?
**En memoria**: Miles (limitado por RAM del navegador)
**Rendimiento óptimo**: Hasta ~500 tareas
**Con optimizaciones**: Miles

---

## Compatibilidad

### ¿Qué navegadores soporta?
- Chrome (últimas versiones)
- Firefox (últimas versiones)
- Safari (últimas versiones)
- Edge (últimas versiones)

**No soporta**: Internet Explorer

### ¿Funciona en móviles?
Sí, el diseño es responsive. Se adapta a:
- Desktop (1024px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

En móviles, la tabla tiene scroll horizontal.

---

## Licencia y Uso

### ¿Puedo usar este proyecto comercialmente?
Sí, puedes usar, modificar y distribuir este proyecto libremente.

### ¿Debo dar crédito?
No es obligatorio, pero es apreciado.

### ¿Hay soporte?
Este es un proyecto de ejemplo. No hay soporte oficial, pero puedes:
- Revisar la documentación incluida
- Modificar el código según tus necesidades
- Consultar la comunidad de React/TypeScript

---

## Contacto

### ¿Dónde encuentro más ayuda?

**Documentación del proyecto:**
- [README.md](README.md)
- [INSTALACION.md](INSTALACION.md)
- [FUNCIONALIDADES.md](FUNCIONALIDADES.md)
- [QUICK_START.md](QUICK_START.md)
- [EJEMPLOS_USO.md](EJEMPLOS_USO.md)

**Recursos externos:**
- React: https://react.dev
- TypeScript: https://www.typescriptlang.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Vite: https://vitejs.dev
- Lucide Icons: https://lucide.dev

---

**¿No encuentras tu pregunta?**

Revisa la documentación completa en los archivos .md incluidos en el proyecto.
