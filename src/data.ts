import { Analista, Tarea, Usuario } from './types';

// Lista de analistas disponibles
export const analistas: Analista[] = [
  { id: 'RM26', nombre: 'Jefferson', equipo: 'CPE' },
  { id: 'AZ01', nombre: 'Ana', equipo: 'Recaudacion' },
  { id: 'AU50', nombre: 'Luis', equipo: 'Registro' },
  { id: 'OM10', nombre: 'Omar', equipo: 'Fiscalizacion' },
  { id: 'PQ25', nombre: 'Laura', equipo: 'Cobranza' },
];

// Datos de ejemplo (iniciales)
export const tareasIniciales: Tarea[] = [
  {
    id: '1',
    analista: analistas[0], // Jefferson - CPE
    ticket: 'I-1230412',
    titulo: 'Error en PDT 601',
    estadoProceso: 'Asignado',
    estadoSolucion: 'Por Iniciar',
    prioridad: 'Baja',
    orden: 1,
    fechaProyectada: '2025-03-20',
    comentario: '',
  },
  {
    id: '2',
    analista: analistas[1], // Ana - Recaudacion
    ticket: 'I-1230413',
    titulo: 'No se puede descargar constancia',
    estadoProceso: 'Iniciado',
    estadoSolucion: 'En Análisis',
    prioridad: 'Media',
    orden: 1,
    fechaProyectada: '2025-03-02',
    comentario: '',
  },
  {
    id: '3',
    analista: analistas[2], // Luis - Registro
    ticket: 'I-1230414',
    titulo: 'Error al mostrar datos',
    estadoProceso: 'Iniciado',
    estadoSolucion: 'Raíz Identificada',
    prioridad: 'Alta',
    orden: 1,
    fechaProyectada: '2025-02-20',
    comentario: '',
  },
  {
    id: '4',
    analista: analistas[3], // Omar - Fiscalizacion
    ticket: 'I-1230415',
    titulo: 'Problema de migración',
    estadoProceso: 'Iniciado',
    estadoSolucion: 'Pase / Solución en Ejecución',
    prioridad: 'Alta',
    orden: 1,
    fechaProyectada: '2025-07-20',
    comentario: '',
  },
  {
    id: '5',
    analista: analistas[4], // Laura - Cobranza
    ticket: 'I-1230416',
    titulo: 'LOGs indican fallas',
    estadoProceso: 'Atendido',
    estadoSolucion: '',
    prioridad: 'Media',
    orden: null,
    fechaProyectada: '2025-04-20',
    comentario: '',
  },
];

// Usuarios del sistema
export const usuarios: Usuario[] = [
  // Administradores
  {
    id: '1',
    username: 'admin',
    password: 'admin123',
    nombre: 'Administrador',
    rol: 'Administrador',
  },
  {
    id: '2',
    username: 'JCONDOR',
    password: '123456',
    nombre: 'JCONDOR',
    rol: 'Administrador',
  },
  // Líderes de Equipo
  {
    id: '3',
    username: 'lider.cpe',
    password: '123456',
    nombre: 'Líder CPE',
    rol: 'Lider',
    equipo: 'CPE',
  },
  {
    id: '4',
    username: 'lider.recaudacion',
    password: '123456',
    nombre: 'Líder Recaudación',
    rol: 'Lider',
    equipo: 'Recaudacion',
  },
  {
    id: '5',
    username: 'lider.registro',
    password: '123456',
    nombre: 'Líder Registro',
    rol: 'Lider',
    equipo: 'Registro',
  },
  {
    id: '6',
    username: 'lider.fiscalizacion',
    password: '123456',
    nombre: 'Líder Fiscalización',
    rol: 'Lider',
    equipo: 'Fiscalizacion',
  },
  {
    id: '7',
    username: 'lider.cobranza',
    password: '123456',
    nombre: 'Líder Cobranza',
    rol: 'Lider',
    equipo: 'Cobranza',
  },
  // Usuarios Analistas vinculados a cada analista
  {
    id: '8',
    username: 'jefferson',
    password: '123456',
    nombre: 'Jefferson',
    rol: 'Analista',
    analistaId: 'RM26',
    equipo: 'CPE',
  },
  {
    id: '9',
    username: 'ana',
    password: '123456',
    nombre: 'Ana',
    rol: 'Analista',
    analistaId: 'AZ01',
    equipo: 'Recaudacion',
  },
  {
    id: '10',
    username: 'luis',
    password: '123456',
    nombre: 'Luis',
    rol: 'Analista',
    analistaId: 'AU50',
    equipo: 'Registro',
  },
  {
    id: '11',
    username: 'omar',
    password: '123456',
    nombre: 'Omar',
    rol: 'Analista',
    analistaId: 'OM10',
    equipo: 'Fiscalizacion',
  },
  {
    id: '12',
    username: 'laura',
    password: '123456',
    nombre: 'Laura',
    rol: 'Analista',
    analistaId: 'PQ25',
    equipo: 'Cobranza',
  },
];
