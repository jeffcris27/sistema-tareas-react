# 🚀 EMPEZAR AQUÍ - Primera Vez

## Bienvenido al Sistema de Gestión de Tareas

Este es tu punto de partida para comenzar a usar la aplicación.

---

## ⚡ Inicio Rápido (5 minutos)

### Paso 1: Verificar Node.js
Abre una terminal y ejecuta:
```bash
node --version
```

**¿Aparece un número de versión?** ✅ Continúa al Paso 2

**¿Dice "command not found"?** ❌ Instala Node.js:
1. Ve a https://nodejs.org/
2. Descarga la versión LTS
3. Instala y reinicia la terminal
4. Vuelve a ejecutar `node --version`

### Paso 2: Instalar Dependencias
En la terminal, navega a la carpeta del proyecto:
```bash
cd E:\DevClaude\sistema1
```

Luego instala las dependencias:
```bash
npm install
```

⏳ Esto tomará 1-2 minutos. Verás muchos mensajes en la terminal.

### Paso 3: Ejecutar la Aplicación
```bash
npm run dev
```

Deberías ver algo como:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

### Paso 4: Abrir en el Navegador
Abre tu navegador y ve a:
```
http://localhost:5173
```

🎉 **¡Listo!** La aplicación debería estar funcionando.

---

## 📋 Primeros Pasos en la Aplicación

### 1. Explora la Interfaz
Verás:
- **Header**: Título y botón "Nueva Tarea"
- **Filtros**: 4 selectores + búsqueda
- **Tabla**: 5 tareas de ejemplo con 9 columnas
- **Paginación**: Controles en la parte inferior

### 2. Crea tu Primera Tarea
1. Click en **"Nueva Tarea"** (botón azul arriba a la derecha)
2. Completa el formulario:
   - Selecciona un **Analista**
   - Ingresa un **Ticket** (ej: "TEST-001")
   - Ingresa un **Título** (ej: "Mi primera tarea")
   - Deja los demás valores por defecto
3. Click en **"Crear Tarea"**

✅ Tu tarea aparecerá en la tabla

### 3. Edita una Tarea
1. Click en el **icono de lápiz** (✏️) en cualquier fila
2. Cambia el **Estado del Proceso** a "Iniciado"
3. Observa cómo el **Estado de Solución** cambia automáticamente
4. Click en **"Guardar Cambios"**

### 4. Usa los Filtros
1. En **"Filtro por Prioridad"**, selecciona "Alta"
2. Observa cómo solo se muestran tareas de prioridad alta
3. Selecciona "Todos" para ver todas nuevamente

### 5. Busca una Tarea
1. En el campo **"Búsqueda General"**, escribe "error"
2. Verás solo tareas que contengan "error" en su título, ticket o comentario

### 6. Elimina una Tarea
1. Click en el **icono de basura** (🗑️) en cualquier fila
2. Confirma la eliminación
3. La tarea desaparece

---

## 📚 Documentación Disponible

El proyecto incluye documentación completa:

### Para Empezar
- **[EMPEZAR_AQUI.md](EMPEZAR_AQUI.md)** ← Estás aquí
- **[QUICK_START.md](QUICK_START.md)** - Referencia rápida
- **[INSTALACION.md](INSTALACION.md)** - Guía detallada de instalación

### Para Aprender
- **[README.md](README.md)** - Descripción general del proyecto
- **[FUNCIONALIDADES.md](FUNCIONALIDADES.md)** - Documentación técnica completa
- **[EJEMPLOS_USO.md](EJEMPLOS_USO.md)** - Casos prácticos y ejemplos

### Para Desarrolladores
- **[ESTRUCTURA_PROYECTO.txt](ESTRUCTURA_PROYECTO.txt)** - Árbol de archivos y detalles
- **[RESUMEN_PROYECTO.md](RESUMEN_PROYECTO.md)** - Resumen ejecutivo
- **[FAQ.md](FAQ.md)** - Preguntas frecuentes

---

## 🎯 Conceptos Clave

### Estados del Proceso
Las tareas tienen 3 estados principales:

1. **Asignado** 🟦
   - Tarea asignada pero no iniciada
   - Estado de Solución: "Por Iniciar" (automático)

2. **Iniciado** 🟨
   - Tarea en progreso
   - Estado de Solución: En Análisis, Raíz Identificada, etc.

3. **Atendido** 🟩
   - Tarea completada
   - Estado de Solución: Vacío (automático)
   - Orden: Vacío (automático)

### Prioridades
Las tareas se ordenan automáticamente por prioridad:

1. **Alta** 🔴 - Se muestran primero
2. **Media** 🟡 - Se muestran después
3. **Baja** 🟢 - Se muestran al final

### Filtros
Los filtros se **combinan** (AND lógico):
- Si filtras por Analista "Luis" Y Prioridad "Alta"
- Solo verás tareas de Luis con prioridad Alta

---

## ⚙️ Comandos Útiles

### Desarrollo
```bash
npm run dev          # Inicia servidor de desarrollo
```
Presiona `Ctrl + C` para detener

### Producción
```bash
npm run build        # Compila para producción
npm run preview      # Vista previa de producción
```

### Solución de Problemas
```bash
# Si algo no funciona, prueba:
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## 🎨 Personalización Básica

### Cambiar Analistas
Edita `src/data.ts`:
```typescript
export const analistas: Analista[] = [
  { id: 'RM26', nombre: 'Jefferson' },
  { id: 'TU01', nombre: 'TuNombre' },  // Agrega aquí
];
```

### Cambiar Tareas por Página
Edita `src/App.tsx`:
```typescript
const tareasPorPagina = 20;  // Cambia este número
```

### Cambiar Colores de Prioridad
Edita `src/components/TablaTask.tsx`:
```typescript
case 'Alta':
  return 'bg-red-100 text-red-800';  // Cambia aquí
```

---

## ❓ Preguntas Frecuentes

### ¿Los datos se guardan?
**No**, los datos se pierden al recargar la página.

Para persistencia, ve a [FAQ.md](FAQ.md) sección "Datos y Persistencia".

### ¿Puedo usar esto en producción?
Sí, pero considera agregar:
- Persistencia de datos (backend o LocalStorage)
- Autenticación
- Validaciones del servidor
- Tests

### ¿Cómo agrego más funcionalidades?
Revisa [FUNCIONALIDADES.md](FUNCIONALIDADES.md) sección "Mejoras Futuras".

### ¿Qué hago si algo no funciona?
1. Revisa [FAQ.md](FAQ.md)
2. Verifica la consola del navegador (F12)
3. Lee los mensajes de error
4. Revisa [INSTALACION.md](INSTALACION.md)

---

## 🚦 Próximos Pasos Recomendados

### Nivel 1: Usuario
1. ✅ Ejecutar la aplicación
2. ✅ Crear algunas tareas de prueba
3. ✅ Probar todos los filtros
4. ✅ Entender los estados dependientes
5. 📖 Leer [EJEMPLOS_USO.md](EJEMPLOS_USO.md)

### Nivel 2: Power User
1. 📖 Leer [FUNCIONALIDADES.md](FUNCIONALIDADES.md)
2. 🎨 Personalizar datos iniciales
3. 🎨 Cambiar colores y estilos
4. 💾 Implementar LocalStorage para persistencia

### Nivel 3: Desarrollador
1. 📖 Revisar [ESTRUCTURA_PROYECTO.txt](ESTRUCTURA_PROYECTO.txt)
2. 🔍 Explorar el código fuente
3. 🧪 Agregar tests
4. 🚀 Implementar nuevas funcionalidades
5. 🌐 Crear backend con API REST

---

## 📞 Recursos de Ayuda

### Dentro del Proyecto
- Todos los archivos `.md` en la raíz del proyecto
- Comentarios en el código fuente
- TypeScript types para autocompletado

### Recursos Externos
- **React**: https://react.dev
- **TypeScript**: https://typescriptlang.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Vite**: https://vitejs.dev
- **Lucide Icons**: https://lucide.dev

---

## ✅ Checklist de Inicio

Marca cada ítem conforme lo completes:

- [ ] Node.js instalado
- [ ] Dependencias instaladas (`npm install`)
- [ ] Aplicación corriendo (`npm run dev`)
- [ ] Navegador abierto en http://localhost:5173
- [ ] Primera tarea creada
- [ ] Tarea editada
- [ ] Filtros probados
- [ ] Búsqueda probada
- [ ] Documentación revisada

---

## 🎓 Consejos Finales

1. **Experimenta**: No tengas miedo de probar cosas, los datos no son permanentes
2. **Lee la Documentación**: Hay mucha información útil en los archivos .md
3. **Revisa el Código**: Es la mejor forma de aprender
4. **Personaliza**: Haz tuyo el proyecto, cambia lo que necesites
5. **Pregunta**: Si tienes dudas, revisa [FAQ.md](FAQ.md)

---

## 🎉 ¡Listo para Empezar!

Ya tienes todo lo necesario para usar el sistema.

**Siguiente paso recomendado**:
Ejecuta `npm run dev` y comienza a crear tareas.

**¿Necesitas más ayuda?**
Lee [QUICK_START.md](QUICK_START.md) para una referencia rápida.

---

**¡Disfruta usando el Sistema de Gestión de Tareas!** 🚀
