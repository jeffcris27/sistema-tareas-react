import React, { useMemo } from 'react';
import { Search, Mic } from 'lucide-react';
import { Filtros, EstadoProceso, EstadoSolucion, Prioridad, Analista, Usuario, Equipo } from '../types';

interface FiltrosProps {
  filtros: Filtros;
  setFiltros: React.Dispatch<React.SetStateAction<Filtros>>;
  analistas: Analista[];
  usuario: Usuario;
}

const FiltrosComponent: React.FC<FiltrosProps> = ({ filtros, setFiltros, analistas, usuario }) => {
  const equipos: Equipo[] = ['CPE', 'Recaudacion', 'Registro', 'Fiscalizacion', 'Cobranza'];
  const estadosProceso: EstadoProceso[] = ['Asignado', 'Iniciado', 'Atendido', 'Devuelto', 'Cerrado', 'Rechazado'];
  const estadosSolucion: EstadoSolucion[] = [
    'Por Iniciar',
    'En Análisis',
    'Raíz Identificada',
    'Pase / Solución en Ejecución',
    'Detenido',
  ];
  const prioridades: Prioridad[] = ['Baja', 'Media', 'Alta'];

  // Filtrar analistas según el rol del usuario
  const analistasVisibles = useMemo(() => {
    // Administrador: ve todos los analistas
    if (usuario.rol === 'Administrador') {
      return analistas;
    }
    // Líder: solo ve los analistas de su equipo
    if (usuario.rol === 'Lider' && usuario.equipo) {
      return analistas.filter((a) => a.equipo === usuario.equipo);
    }
    // Analista: no ve el filtro (se retorna array vacío)
    return [];
  }, [analistas, usuario]);

  // Determinar si se debe mostrar el filtro de analistas
  const mostrarFiltroAnalistas = usuario.rol === 'Administrador' || usuario.rol === 'Lider';

  // Determinar si se debe mostrar el filtro de equipos (solo para Administrador)
  const mostrarFiltroEquipos = usuario.rol === 'Administrador';

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className={`grid grid-cols-1 md:grid-cols-2 ${mostrarFiltroEquipos ? 'lg:grid-cols-6' : mostrarFiltroAnalistas ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-4`}>
        {/* Filtro por Equipo - Solo para Administrador */}
        {mostrarFiltroEquipos && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filtro por Equipo
            </label>
            <select
              value={filtros.equipo}
              onChange={(e) => setFiltros({ ...filtros, equipo: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">Todos</option>
              {equipos.map((eq) => (
                <option key={eq} value={eq}>
                  {eq}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Filtro por Analista - Solo para Administrador y Líder */}
        {mostrarFiltroAnalistas && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filtro por Analista
            </label>
            <select
              value={filtros.analista}
              onChange={(e) => setFiltros({ ...filtros, analista: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">Todos</option>
              {analistasVisibles.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.id} - {a.nombre}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Filtro por Estado del Proceso */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filtro por Estado del Proceso
          </label>
          <select
            value={filtros.estadoProceso}
            onChange={(e) => setFiltros({ ...filtros, estadoProceso: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="">Todos</option>
            {estadosProceso.map((ep) => (
              <option key={ep} value={ep}>
                {ep}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro por Estado de Solución */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filtro por Estado de Solución
          </label>
          <select
            value={filtros.estadoSolucion}
            onChange={(e) => setFiltros({ ...filtros, estadoSolucion: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="">Todos</option>
            {estadosSolucion.map((es) => (
              <option key={es} value={es}>
                {es}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro por Prioridad */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filtro por Prioridad
          </label>
          <select
            value={filtros.prioridad}
            onChange={(e) => setFiltros({ ...filtros, prioridad: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="">Todos</option>
            {prioridades.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Búsqueda General */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Búsqueda General
          </label>
          <div className="relative">
            <input
              type="text"
              value={filtros.busqueda}
              onChange={(e) => setFiltros({ ...filtros, busqueda: e.target.value })}
              placeholder="Buscar..."
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <Mic className="absolute right-3 top-2.5 text-gray-400 cursor-pointer hover:text-gray-600" size={18} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiltrosComponent;
