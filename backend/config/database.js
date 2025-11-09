require('dotenv').config();
const mysql = require('mysql2/promise');
const { MongoClient } = require('mongodb');

// Intentar cargar el driver de Informix (opcional)
let ifxnjs = null;
try {
  ifxnjs = require('ifxnjs');
} catch (e) {
  // El paquete ifxnjs no está instalado, continuamos sin él
}

// Configuración de conexión según tipo de BD
const dbConfig = {
  type: process.env.DB_TYPE || 'mysql',

  mysql: {
    host: process.env.MYSQL_HOST || 'localhost',
    port: parseInt(process.env.MYSQL_PORT) || 3306,
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'sistema_tareas',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  },

  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/sistema_tareas'
  },

  informix: {
    host: process.env.INFORMIX_HOST || 'localhost',
    port: parseInt(process.env.INFORMIX_PORT) || 9088,
    database: process.env.INFORMIX_DATABASE || 'sistema_tareas',
    server: process.env.INFORMIX_SERVER || 'informix',
    user: process.env.INFORMIX_USER || 'informix',
    password: process.env.INFORMIX_PASSWORD || '',
    protocol: process.env.INFORMIX_PROTOCOL || 'onsoctcp'
  }
};

// Pool de conexiones MySQL
let mysqlPool = null;

// Cliente MongoDB
let mongoClient = null;
let mongoDb = null;

// Pool de conexiones Informix
let ifxPool = null;

/**
 * Inicializa la conexión a la base de datos según el tipo configurado
 */
async function initDatabase() {
  try {
    switch (dbConfig.type) {
      case 'mysql':
        mysqlPool = mysql.createPool(dbConfig.mysql);
        await mysqlPool.query('SELECT 1');
        console.log('✅ Conectado a MySQL');
        break;

      case 'mongodb':
        mongoClient = new MongoClient(dbConfig.mongodb.uri);
        await mongoClient.connect();
        mongoDb = mongoClient.db();
        console.log('✅ Conectado a MongoDB');
        break;

      case 'informix':
        if (!ifxnjs) {
          console.log('❌ ERROR: Driver Informix no está instalado');
          console.log('');
          console.log('Para usar Informix, ejecuta:');
          console.log('  npm install ifxnjs');
          console.log('');
          console.log('Requisitos previos:');
          console.log('1. Informix Client SDK 4.10 xC2 o superior instalado');
          console.log('2. Variables de entorno configuradas (INFORMIXDIR, LD_LIBRARY_PATH)');
          console.log('');
          console.log('Documentación: https://openinformix.github.io/IfxNode/');
          throw new Error('Driver Informix (ifxnjs) no está instalado');
        }

        // Construir connection string para Informix
        const connString = `SERVER=${dbConfig.informix.server};` +
                          `DATABASE=${dbConfig.informix.database};` +
                          `HOST=${dbConfig.informix.host};` +
                          `SERVICE=${dbConfig.informix.port};` +
                          `UID=${dbConfig.informix.user};` +
                          `PWD=${dbConfig.informix.password};` +
                          `PROTOCOL=${dbConfig.informix.protocol}`;

        // Crear pool de conexiones
        ifxPool = ifxnjs.Pool();
        await ifxPool.init(10, connString); // 10 conexiones en el pool

        // Probar conexión
        const conn = await ifxPool.open();
        await conn.query('SELECT 1 FROM systables WHERE tabid=1');
        await conn.close();

        console.log('✅ Conectado a Informix Dynamic Server');
        console.log(`   Server: ${dbConfig.informix.server}`);
        console.log(`   Database: ${dbConfig.informix.database}`);

      default:
        throw new Error(`Tipo de base de datos no soportado: ${dbConfig.type}`);
    }
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error);
    throw error;
  }
}

/**
 * Obtiene la conexión/pool según el tipo de BD
 */
function getConnection() {
  switch (dbConfig.type) {
    case 'mysql':
      return mysqlPool;
    case 'mongodb':
      return mongoDb;
    case 'informix':
      return ifxPool;
    default:
      throw new Error('Base de datos no inicializada');
  }
}

/**
 * Cierra todas las conexiones a la base de datos
 */
async function closeDatabase() {
  try {
    if (mysqlPool) {
      await mysqlPool.end();
      console.log('MySQL desconectado');
    }
    if (mongoClient) {
      await mongoClient.close();
      console.log('MongoDB desconectado');
    }
    if (ifxPool) {
      await ifxPool.close();
      console.log('Informix desconectado');
    }
  } catch (error) {
    console.error('Error al cerrar conexiones:', error);
  }
}

module.exports = {
  dbConfig,
  initDatabase,
  getConnection,
  closeDatabase
};
