// Configuración de base de datos

export type DatabaseType = 'mysql' | 'mongodb' | 'informix';

export interface DatabaseConfig {
  type: DatabaseType;
  apiUrl: string;
}

export const getDatabaseConfig = (): DatabaseConfig => {
  return {
    type: (import.meta.env.VITE_DB_TYPE as DatabaseType) || 'mysql',
    apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  };
};

export const dbConfig = getDatabaseConfig();
