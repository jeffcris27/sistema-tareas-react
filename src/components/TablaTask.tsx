import React from 'react';
import { Pencil, Trash2, Lock } from 'lucide-react';
import { Tarea, EstadoProceso, Prioridad, Usuario } from '../types';

interface TablaTaskProps {
  tareas: Tarea[];
  onEditar: (tarea: Tarea) => void;
  onEliminar: (id: string) => void;
  onCambiarEstado: (id: string, nuevoEstado: EstadoProceso) => void;
  esAdministrador: boolean;
  usuario: Usuario;
}

const TablaTask: React.FC<TablaTaskProps> = ({ tareas, onEditar, onEliminar, onCambiarEstado, esAdministrador, usuario }) => {
  // Función para verificar si el usuario puede editar la tarea
  const puedeEditarTarea = (tarea: Tarea): boolean => {
    // Administrador puede editar todas las tareas
    if (esAdministrador) return true;

    // Líder puede editar las tareas de su equipo
    if (usuario.rol === 'Lider' && usuario.equipo) {
      return tarea.analista.equipo === usuario.equipo;
    }

    // Analista solo puede editar sus propias tareas
    if (usuario.rol === 'Analista' && usuario.analistaId) {
      return tarea.analista.id === usuario.analistaId;
    }

    return false;
  };
  const getEstadoProcesoColor = (estado: EstadoProceso): string => {
    switch (estado) {
      case 'Asignado':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Iniciado':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Atendido':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Devuelto':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Cerrado':
        return 'bg-gray-800 text-white border-gray-900';
      case 'Rechazado':
        return 'bg-gray-400 text-gray-800 border-gray-500';
    }
  };

  const getPrioridadColor = (prioridad: Prioridad): string => {
    switch (prioridad) {
      case 'Alta':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Media':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Baja':
        return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const formatearFecha = (fecha: string): string => {
    const [year, month, day] = fecha.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-8">

            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Registro del Analista
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Ticket
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Título
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Estado del Proceso
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Estado de Solución
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Prioridad
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-20">
              Orden
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Fecha Proyectada de Atención
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Comentario
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {tareas.length === 0 ? (
            <tr>
              <td colSpan={10} className="px-4 py-8 text-center text-gray-500">
                No se encontraron tareas
              </td>
            </tr>
          ) : (
            tareas.map((tarea) => (
              <tr key={tarea.id} className="hover:bg-gray-50 transition-colors duration-150">
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {puedeEditarTarea(tarea) ? (
                      <>
                        <button
                          onClick={() => onEditar(tarea)}
                          className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors duration-150"
                          title="Editar"
                        >
                          <Pencil size={16} />
                        </button>
                        {esAdministrador && (
                          <button
                            onClick={() => onEliminar(tarea.id)}
                            className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors duration-150"
                            title="Eliminar"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </>
                    ) : (
                      <div className="p-1 text-gray-400" title="No tienes permiso para editar esta tarea">
                        <Lock size={16} />
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {tarea.analista.id} - {tarea.analista.nombre}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">{tarea.ticket}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{tarea.titulo}</td>
                <td className="px-4 py-3 text-sm">
                  <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getEstadoProcesoColor(tarea.estadoProceso)}`}>
                    {tarea.estadoProceso}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {tarea.estadoSolucion || '-'}
                </td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium border ${getPrioridadColor(
                      tarea.prioridad
                    )}`}
                  >
                    {tarea.prioridad}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 text-center">
                  {tarea.orden !== null ? tarea.orden : '-'}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {formatearFecha(tarea.fechaProyectada)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{tarea.comentario || '-'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TablaTask;
