import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { Analista, Equipo } from '../types';

interface AdminAnalistasProps {
  analistas: Analista[];
  onActualizar: (analistas: Analista[]) => void;
  usarAPI?: boolean;
  analistasAPI?: {
    createAnalista: (analista: Analista) => Promise<Analista | null>;
    updateAnalista: (id: string, analista: Partial<Analista>) => Promise<Analista | null>;
    deleteAnalista: (id: string) => Promise<boolean>;
  };
  onCambioRealizado?: () => void | Promise<void>;
}

const AdminAnalistas: React.FC<AdminAnalistasProps> = ({ analistas, onActualizar, usarAPI = false, analistasAPI, onCambioRealizado }) => {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [analistaEditando, setAnalistaEditando] = useState<Analista | null>(null);
  const [formData, setFormData] = useState<Analista>({
    id: '',
    nombre: '',
    equipo: 'CPE',
  });

  const equipos: Equipo[] = ['CPE', 'Recaudacion', 'Registro', 'Fiscalizacion', 'Cobranza'];

  const handleNuevo = () => {
    setAnalistaEditando(null);
    setFormData({ id: '', nombre: '', equipo: 'CPE' });
    setModalAbierto(true);
  };

  const handleEditar = (analista: Analista) => {
    setAnalistaEditando(analista);
    setFormData(analista);
    setModalAbierto(true);
  };

  const handleEliminar = async (id: string) => {
    if (window.confirm('¿Está seguro de eliminar este analista?')) {
      if (usarAPI && analistasAPI) {
        await analistasAPI.deleteAnalista(id);
        if (onCambioRealizado) await onCambioRealizado();
      } else {
        onActualizar(analistas.filter((a) => a.id !== id));
      }
    }
  };

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.id.trim() || !formData.nombre.trim()) {
      alert('Todos los campos son requeridos');
      return;
    }

    if (analistaEditando) {
      // Editar
      if (usarAPI && analistasAPI) {
        await analistasAPI.updateAnalista(analistaEditando.id, formData);
        if (onCambioRealizado) await onCambioRealizado();
      } else {
        onActualizar(
          analistas.map((a) => (a.id === analistaEditando.id ? formData : a))
        );
      }
    } else {
      // Crear nuevo
      if (analistas.some((a) => a.id === formData.id)) {
        alert('Ya existe un analista con ese ID');
        return;
      }
      if (usarAPI && analistasAPI) {
        await analistasAPI.createAnalista(formData);
        if (onCambioRealizado) await onCambioRealizado();
      } else {
        onActualizar([...analistas, formData]);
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
            <h2 className="text-2xl font-bold text-gray-800">Administrar Analistas</h2>
            <p className="text-sm text-gray-500 mt-1">
              Total de analistas: {analistas.length}
            </p>
          </div>
          <button
            onClick={handleNuevo}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
          >
            <Plus size={20} />
            Nuevo Analista
          </button>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Equipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-32">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {analistas.map((analista) => (
                <tr key={analista.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {analista.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{analista.nombre}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-xs font-medium">
                      {analista.equipo}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditar(analista)}
                        className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                        title="Editar"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleEliminar(analista.id)}
                        className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                        title="Eliminar"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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
                {analistaEditando ? 'Editar Analista' : 'Nuevo Analista'}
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
                  ID del Analista <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value.toUpperCase() })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ej: RM26"
                  required
                  disabled={!!analistaEditando}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nombre del analista"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Equipo <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.equipo}
                  onChange={(e) => setFormData({ ...formData, equipo: e.target.value as Equipo })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  {equipos.map((equipo) => (
                    <option key={equipo} value={equipo}>
                      {equipo}
                    </option>
                  ))}
                </select>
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
                  {analistaEditando ? 'Guardar Cambios' : 'Crear Analista'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAnalistas;
