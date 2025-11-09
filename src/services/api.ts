import axios, { AxiosInstance } from 'axios';
import { dbConfig } from '../config/database';
import { Tarea, Usuario, Analista, EstadoProceso, EstadoSolucion } from '../types';
import { EquipoData } from '../components/AdminEquipos';

// Instancia de axios configurada
const apiClient: AxiosInstance = axios.create({
  baseURL: dbConfig.apiUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token de autenticación si existe
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ============= TAREAS =============
export const tareasApi = {
  getAll: async (): Promise<Tarea[]> => {
    const response = await apiClient.get<Tarea[]>('/tareas');
    return response.data;
  },

  getById: async (id: string): Promise<Tarea> => {
    const response = await apiClient.get<Tarea>(`/tareas/${id}`);
    return response.data;
  },

  create: async (tarea: Omit<Tarea, 'id'>): Promise<Tarea> => {
    const response = await apiClient.post<Tarea>('/tareas', tarea);
    return response.data;
  },

  update: async (id: string, tarea: Partial<Tarea>): Promise<Tarea> => {
    const response = await apiClient.put<Tarea>(`/tareas/${id}`, tarea);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/tareas/${id}`);
  },
};

// ============= USUARIOS =============
export const usuariosApi = {
  getAll: async (): Promise<Usuario[]> => {
    const response = await apiClient.get<Usuario[]>('/usuarios');
    return response.data;
  },

  getById: async (id: string): Promise<Usuario> => {
    const response = await apiClient.get<Usuario>(`/usuarios/${id}`);
    return response.data;
  },

  create: async (usuario: Omit<Usuario, 'id'>): Promise<Usuario> => {
    const response = await apiClient.post<Usuario>('/usuarios', usuario);
    return response.data;
  },

  update: async (id: string, usuario: Partial<Usuario>): Promise<Usuario> => {
    const response = await apiClient.put<Usuario>(`/usuarios/${id}`, usuario);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/usuarios/${id}`);
  },

  login: async (username: string, password: string): Promise<{ usuario: Usuario; token: string }> => {
    const response = await apiClient.post<{ usuario: Usuario; token: string }>('/auth/login', {
      username,
      password,
    });
    return response.data;
  },
};

// ============= ANALISTAS =============
export const analistasApi = {
  getAll: async (): Promise<Analista[]> => {
    const response = await apiClient.get<Analista[]>('/analistas');
    return response.data;
  },

  getById: async (id: string): Promise<Analista> => {
    const response = await apiClient.get<Analista>(`/analistas/${id}`);
    return response.data;
  },

  create: async (analista: Analista): Promise<Analista> => {
    const response = await apiClient.post<Analista>('/analistas', analista);
    return response.data;
  },

  update: async (id: string, analista: Partial<Analista>): Promise<Analista> => {
    const response = await apiClient.put<Analista>(`/analistas/${id}`, analista);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/analistas/${id}`);
  },
};

// ============= EQUIPOS =============
export const equiposApi = {
  getAll: async (): Promise<EquipoData[]> => {
    const response = await apiClient.get<EquipoData[]>('/equipos');
    return response.data;
  },

  getByNombre: async (nombre: string): Promise<EquipoData> => {
    const response = await apiClient.get<EquipoData>(`/equipos/${nombre}`);
    return response.data;
  },

  create: async (equipo: EquipoData): Promise<EquipoData> => {
    const response = await apiClient.post<EquipoData>('/equipos', equipo);
    return response.data;
  },

  update: async (nombre: string, equipo: Partial<EquipoData>): Promise<EquipoData> => {
    const response = await apiClient.put<EquipoData>(`/equipos/${nombre}`, equipo);
    return response.data;
  },

  delete: async (nombre: string): Promise<void> => {
    await apiClient.delete(`/equipos/${nombre}`);
  },
};

// ============= ESTADOS =============
export const estadosApi = {
  getEstadosProceso: async (): Promise<EstadoProceso[]> => {
    const response = await apiClient.get<EstadoProceso[]>('/estados/proceso');
    return response.data;
  },

  getEstadosSolucion: async (): Promise<EstadoSolucion[]> => {
    const response = await apiClient.get<EstadoSolucion[]>('/estados/solucion');
    return response.data;
  },
};

export default apiClient;
