require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDatabase, closeDatabase, dbConfig } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rutas
app.get('/', (req, res) => {
  res.json({
    message: 'API Sistema de Gestión de Tareas',
    version: '1.0.0',
    database: dbConfig.type,
    status: 'running'
  });
});

// Importar rutas
const authRoutes = require('./routes/auth');
const tareasRoutes = require('./routes/tareas');
const usuariosRoutes = require('./routes/usuarios');
const analistasRoutes = require('./routes/analistas');
const equiposRoutes = require('./routes/equipos');
const estadosRoutes = require('./routes/estados');

// Usar rutas
app.use('/api/auth', authRoutes);
app.use('/api/tareas', tareasRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/analistas', analistasRoutes);
app.use('/api/equipos', equiposRoutes);
app.use('/api/estados', estadosRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Error interno del servidor',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Inicializar servidor
async function startServer() {
  try {
    // Inicializar base de datos
    await initDatabase();

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📊 Base de datos: ${dbConfig.type.toUpperCase()}`);
      console.log(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}\n`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
}

// Manejo de señales de terminación
process.on('SIGTERM', async () => {
  console.log('SIGTERM recibido, cerrando servidor...');
  await closeDatabase();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('\nSIGINT recibido, cerrando servidor...');
  await closeDatabase();
  process.exit(0);
});

// Iniciar el servidor
startServer();
