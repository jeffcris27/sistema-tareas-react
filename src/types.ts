// Tipos para el sistema de gestión de tareas

export type EstadoProceso = 'Asignado' | 'Iniciado' | 'Atendido' | 'Devuelto' | 'Cerrado' | 'Rechazado';

export type EstadoSolucion =
  | 'Por Iniciar'
  | 'En Análisis'
  | 'Raíz Identificada'
  | 'Pase / Solución en Ejecución'
  | 'Detenido'
  | '';

export type Prioridad = 'Baja' | 'Media' | 'Alta';

export type Equipo = 'CPE' | 'Recaudacion' | 'Registro' | 'Fiscalizacion' | 'Cobranza';

export interface Analista {
  id: string;
  nombre: string;
  equipo: Equipo;
}

export interface Tarea {
  id: string;
  analista: Analista;
  ticket: string;
  titulo: string;
  estadoProceso: EstadoProceso;
  estadoSolucion: EstadoSolucion;
  prioridad: Prioridad;
  orden: number | null;
  fechaProyectada: string;
  comentario: string;
}

export interface Filtros {
  analista: string;
  equipo: string;
  estadoProceso: string;
  estadoSolucion: string;
  prioridad: string;
  busqueda: string;
}

// Tipos para el sistema de autenticación
export type Rol = 'Administrador' | 'Lider' | 'Analista';

export interface Usuario {
  id: string;
  username: string;
  password: string;
  nombre: string;
  rol: Rol;
  analistaId?: string; // ID del analista asociado (solo para rol Analista)
  equipo?: Equipo; // Equipo que lidera (solo para rol Lider) o al que pertenece (Analista)
}
