import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, AlertCircle } from 'lucide-react';
import { Equipo } from '../types';

interface EquipoData {
  nombre: Equipo;
  descripcion: string;
}

interface AdminEquiposProps {
  equipos: EquipoData[];
  onActualizar: (equipos: EquipoData[]) => void;
  usarAPI?: boolean;
  equiposAPI?: {
    createEquipo: (equipo: EquipoData) => Promise<EquipoData | null>;
    updateEquipo: (nombre: string, equipo: Partial<EquipoData>) => Promise<EquipoData | null>;
    deleteEquipo: (nombre: string) => Promise<boolean>;
  };
}

const AdminEquipos: React.FC<AdminEquiposProps> = ({ equipos, onActualizar, usarAPI = false, equiposAPI }) => {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [equipoEditando, setEquipoEditando] = useState<EquipoData | null>(null);
  const [formData, setFormData] = useState<EquipoData>({
    nombre: 'CPE',
    descripcion: '',
  });

  const equiposDisponibles: Equipo[] = ['CPE', 'Recaudacion', 'Registro', 'Fiscalizacion', 'Cobranza'];

  const handleNuevo = () => {
    setEquipoEditando(null);
    setFormData({ nombre: 'CPE', descripcion: '' });
    setModalAbierto(true);
  };

  const handleEditar = (equipo: EquipoData) => {
    setEquipoEditando(equipo);
    setFormData(equipo);
    setModalAbierto(true);
  };

  const handleEliminar = async (nombre: Equipo) => {
    if (window.confirm(`¿Está seguro de eliminar el equipo "${nombre}"?`)) {
      if (usarAPI && equiposAPI) {
        await equiposAPI.deleteEquipo(nombre);
      } else {
        onActualizar(equipos.filter((e) => e.nombre !== nombre));
      }
    }
  };

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.descripcion.trim()) {
      alert('La descripción es requerida');
      return;
    }

    if (equipoEditando) {
      // Editar
      if (usarAPI && equiposAPI) {
        await equiposAPI.updateEquipo(equipoEditando.nombre, formData);
      } else {
        onActualizar(
          equipos.map((e) => (e.nombre === equipoEditando.nombre ? formData : e))
        );
      }
    } else {
      // Crear nuevo
      if (equipos.some((e) => e.nombre === formData.nombre)) {
        alert('Ya existe un equipo con ese nombre');
        return;
      }
      if (usarAPI && equiposAPI) {
        await equiposAPI.createEquipo(formData);
      } else {
        onActualizar([...equipos, formData]);
      }
    }

    setModalAbierto(false);
  };

  return (
    <div className="px-8 py-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Administrar Equipos</h2>
            <p className="text-sm text-gray-500 mt-1">
              Total de equipos: {equipos.length}
            </p>
          </div>
          <button
            onClick={handleNuevo}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
          >
            <Plus size={20} />
            Nuevo Equipo
          </button>
        </div>

        {/* Info */}
        <div className="p-4 bg-blue-50 border-b border-blue-100">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-semibold">Información importante:</p>
              <p className="mt-1">
                Los equipos son utilizados para organizar a los analistas y asignar líderes.
                Cada equipo puede tener múltiples analistas y un líder asignado.
              </p>
            </div>
          </div>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Nombre del Equipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Descripción
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-32">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {equipos.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-8 text-center text-gray-500">
                    No hay equipos registrados
                  </td>
                </tr>
              ) : (
                equipos.map((equipo) => (
                  <tr key={equipo.nombre} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md font-medium">
                        {equipo.nombre}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{equipo.descripcion}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditar(equipo)}
                          className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                          title="Editar"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleEliminar(equipo.nombre)}
                          className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800">
                {equipoEditando ? 'Editar Equipo' : 'Nuevo Equipo'}
              </h2>
              <button
                onClick={() => setModalAbierto(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleGuardar} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del Equipo <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value as Equipo })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={!!equipoEditando}
                >
                  {equiposDisponibles.map((equipo) => (
                    <option key={equipo} value={equipo}>
                      {equipo}
                    </option>
                  ))}
                </select>
                {equipoEditando && (
                  <p className="text-xs text-gray-500 mt-1">
                    El nombre del equipo no puede ser modificado
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Descripción del equipo"
                  rows={3}
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setModalAbierto(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  {equipoEditando ? 'Guardar Cambios' : 'Crear Equipo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEquipos;
export type { EquipoData };
