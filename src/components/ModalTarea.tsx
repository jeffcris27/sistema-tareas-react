import React, { useState, useEffect, useMemo } from 'react';
import { X } from 'lucide-react';
import { Tarea, Analista, EstadoProceso, EstadoSolucion, Prioridad, Usuario } from '../types';

interface ModalTareaProps {
  tarea: Tarea | null;
  onGuardar: (tarea: Tarea) => void;
  onCerrar: () => void;
  analistas: Analista[];
  usuario: Usuario;
}

const ModalTarea: React.FC<ModalTareaProps> = ({ tarea, onGuardar, onCerrar, analistas, usuario }) => {
  // Filtrar analistas según el rol del usuario
  const analistasDisponibles = useMemo(() => {
    // Administrador: ve todos los analistas
    if (usuario.rol === 'Administrador') {
      return analistas;
    }
    // Líder: solo ve los analistas de su equipo
    if (usuario.rol === 'Lider' && usuario.equipo) {
      return analistas.filter((a) => a.equipo === usuario.equipo);
    }
    // Analista: solo ve su propio analista
    if (usuario.rol === 'Analista' && usuario.analistaId) {
      return analistas.filter((a) => a.id === usuario.analistaId);
    }
    return analistas;
  }, [analistas, usuario]);

  const [formData, setFormData] = useState<Tarea>({
    id: '',
    analista: analistasDisponibles[0] || analistas[0],
    ticket: '',
    titulo: '',
    estadoProceso: 'Asignado',
    estadoSolucion: 'Por Iniciar',
    prioridad: 'Media',
    orden: 1,
    fechaProyectada: new Date().toISOString().split('T')[0],
    comentario: '',
  });

  useEffect(() => {
    if (tarea) {
      setFormData(tarea);
    } else {
      // Si no hay tarea (crear nueva), asignar el primer analista disponible
      setFormData((prev) => ({
        ...prev,
        analista: analistasDisponibles[0] || analistas[0],
      }));
    }
  }, [tarea, analistasDisponibles, analistas]);

  // Estados de solución disponibles según el estado del proceso
  const getEstadosSolucionDisponibles = (): EstadoSolucion[] => {
    if (formData.estadoProceso === 'Asignado') {
      return ['Por Iniciar'];
    } else if (formData.estadoProceso === 'Iniciado') {
      return [
        'En Análisis',
        'Raíz Identificada',
        'Pase / Solución en Ejecución',
        'Detenido',
      ];
    } else {
      return [''];
    }
  };

  const handleEstadoProcesoChange = (nuevoEstado: EstadoProceso) => {
    let estadoSolucion: EstadoSolucion = formData.estadoSolucion;
    let orden = formData.orden;

    // Aplicar lógica de estados dependientes
    if (nuevoEstado === 'Asignado') {
      estadoSolucion = 'Por Iniciar';
    } else if (nuevoEstado === 'Atendido') {
      estadoSolucion = '';
      orden = null;
    } else if (nuevoEstado === 'Iniciado') {
      estadoSolucion = 'En Análisis';
    }

    setFormData({
      ...formData,
      estadoProceso: nuevoEstado,
      estadoSolucion,
      orden,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (!formData.ticket.trim()) {
      alert('El número de ticket es requerido');
      return;
    }
    if (formData.ticket.length > 20) {
      alert('El número de ticket no puede exceder 20 caracteres');
      return;
    }
    if (!formData.titulo.trim()) {
      alert('El título es requerido');
      return;
    }
    if (formData.titulo.length > 100) {
      alert('El título no puede exceder 100 caracteres');
      return;
    }
    if (formData.comentario.length > 100) {
      alert('El comentario no puede exceder 100 caracteres');
      return;
    }
    if (formData.orden !== null && (formData.orden < 1 || formData.orden > 100)) {
      alert('El orden debe estar entre 1 y 100');
      return;
    }

    onGuardar(formData);
  };

  const estadosProceso: EstadoProceso[] = ['Asignado', 'Iniciado', 'Atendido'];
  const prioridades: Prioridad[] = ['Baja', 'Media', 'Alta'];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            {tarea ? 'Editar Tarea' : 'Nueva Tarea'}
          </h2>
          <button
            onClick={onCerrar}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Analista */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Registro y Nombre del Analista <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.analista.id}
              onChange={(e) => {
                const analista = analistasDisponibles.find((a) => a.id === e.target.value);
                if (analista) {
                  setFormData({ ...formData, analista });
                }
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              {analistasDisponibles.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.id} - {a.nombre} ({a.equipo})
                </option>
              ))}
            </select>
          </div>

          {/* Ticket */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Número de Ticket <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.ticket}
              onChange={(e) => setFormData({ ...formData, ticket: e.target.value })}
              maxLength={20}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ej: I-1230412"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Máximo 20 caracteres ({formData.ticket.length}/20)
            </p>
          </div>

          {/* Título */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.titulo}
              onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
              maxLength={100}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Descripción breve de la tarea"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Máximo 100 caracteres ({formData.titulo.length}/100)
            </p>
          </div>

          {/* Grid de 2 columnas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Estado del Proceso */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado del Proceso <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.estadoProceso}
                onChange={(e) => handleEstadoProcesoChange(e.target.value as EstadoProceso)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                {estadosProceso.map((ep) => (
                  <option key={ep} value={ep}>
                    {ep}
                  </option>
                ))}
              </select>
            </div>

            {/* Estado de Solución */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado de Solución
              </label>
              <select
                value={formData.estadoSolucion}
                onChange={(e) =>
                  setFormData({ ...formData, estadoSolucion: e.target.value as EstadoSolucion })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={formData.estadoProceso === 'Atendido'}
              >
                {getEstadosSolucionDisponibles().map((es) => (
                  <option key={es || 'empty'} value={es}>
                    {es || '-'}
                  </option>
                ))}
              </select>
              {formData.estadoProceso === 'Atendido' && (
                <p className="text-xs text-gray-500 mt-1">
                  Bloqueado cuando el estado del proceso es "Atendido"
                </p>
              )}
            </div>

            {/* Prioridad */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prioridad <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.prioridad}
                onChange={(e) =>
                  setFormData({ ...formData, prioridad: e.target.value as Prioridad })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                {prioridades.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* Orden */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Orden</label>
              <input
                type="number"
                value={formData.orden !== null ? formData.orden : ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    orden: e.target.value ? parseInt(e.target.value) : null,
                  })
                }
                min={1}
                max={100}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="1-100"
                disabled={formData.estadoProceso === 'Atendido'}
              />
              {formData.estadoProceso === 'Atendido' && (
                <p className="text-xs text-gray-500 mt-1">
                  Bloqueado cuando el estado del proceso es "Atendido"
                </p>
              )}
            </div>
          </div>

          {/* Fecha Proyectada */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha Proyectada de Atención <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={formData.fechaProyectada}
              onChange={(e) => setFormData({ ...formData, fechaProyectada: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Comentario */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Comentario</label>
            <textarea
              value={formData.comentario}
              onChange={(e) => setFormData({ ...formData, comentario: e.target.value })}
              maxLength={100}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Información adicional sobre la tarea"
            />
            <p className="text-xs text-gray-500 mt-1">
              Máximo 100 caracteres ({formData.comentario.length}/100)
            </p>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onCerrar}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              {tarea ? 'Guardar Cambios' : 'Crear Tarea'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalTarea;
