import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, Eye, EyeOff } from 'lucide-react';
import { Usuario, Rol, Equipo, Analista } from '../types';

interface AdminUsuariosProps {
  usuarios: Usuario[];
  analistas: Analista[];
  onActualizar: (usuarios: Usuario[]) => void;
  usarAPI?: boolean;
  usuariosAPI?: {
    createUsuario: (usuario: Omit<Usuario, 'id'>) => Promise<Usuario | null>;
    updateUsuario: (id: string, usuario: Partial<Usuario>) => Promise<Usuario | null>;
    deleteUsuario: (id: string) => Promise<boolean>;
  };
}

const AdminUsuarios: React.FC<AdminUsuariosProps> = ({ usuarios, analistas, onActualizar, usarAPI = false, usuariosAPI }) => {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState<Usuario | null>(null);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [formData, setFormData] = useState<Usuario>({
    id: '',
    username: '',
    password: '',
    nombre: '',
    rol: 'Analista',
  });

  const roles: Rol[] = ['Administrador', 'Lider', 'Analista'];
  const equipos: Equipo[] = ['CPE', 'Recaudacion', 'Registro', 'Fiscalizacion', 'Cobranza'];

  const handleNuevo = () => {
    setUsuarioEditando(null);
    setFormData({
      id: '',
      username: '',
      password: '',
      nombre: '',
      rol: 'Analista',
    });
    setModalAbierto(true);
  };

  const handleEditar = (usuario: Usuario) => {
    setUsuarioEditando(usuario);
    setFormData(usuario);
    setModalAbierto(true);
  };

  const handleEliminar = async (id: string) => {
    if (window.confirm('¿Está seguro de eliminar este usuario?')) {
      if (usarAPI && usuariosAPI) {
        await usuariosAPI.deleteUsuario(id);
      } else {
        onActualizar(usuarios.filter((u) => u.id !== id));
      }
    }
  };

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password.trim() || !formData.nombre.trim()) {
      alert('Todos los campos obligatorios deben ser completados');
      return;
    }

    // Validar equipo para Líderes
    if (formData.rol === 'Lider' && !formData.equipo) {
      alert('Debe seleccionar un equipo para el rol Líder');
      return;
    }

    // Validar analistaId para Analistas
    if (formData.rol === 'Analista' && !formData.analistaId) {
      alert('Debe seleccionar un analista para el rol Analista');
      return;
    }

    if (usuarioEditando) {
      // Editar
      if (usarAPI && usuariosAPI) {
        await usuariosAPI.updateUsuario(usuarioEditando.id, formData);
      } else {
        onActualizar(
          usuarios.map((u) => (u.id === usuarioEditando.id ? formData : u))
        );
      }
    } else {
      // Crear nuevo
      if (usuarios.some((u) => u.username === formData.username)) {
        alert('Ya existe un usuario con ese username');
        return;
      }
      if (usarAPI && usuariosAPI) {
        const { id, ...nuevoUsuario } = formData;
        await usuariosAPI.createUsuario(nuevoUsuario);
      } else {
        const nuevoUsuario = {
          ...formData,
          id: Date.now().toString(),
        };
        onActualizar([...usuarios, nuevoUsuario]);
      }
    }

    setModalAbierto(false);
  };

  const handleRolChange = (nuevoRol: Rol) => {
    setFormData({
      ...formData,
      rol: nuevoRol,
      equipo: nuevoRol === 'Lider' ? 'CPE' : undefined,
      analistaId: nuevoRol === 'Analista' ? analistas[0]?.id : undefined,
    });
  };

  return (
    <div className="px-8 py-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Administrar Usuarios</h2>
            <p className="text-sm text-gray-500 mt-1">
              Total de usuarios: {usuarios.length}
            </p>
          </div>
          <button
            onClick={handleNuevo}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
          >
            <Plus size={20} />
            Nuevo Usuario
          </button>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Username
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Rol
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Equipo/Analista
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-32">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {usuarios.map((usuario) => (
                <tr key={usuario.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {usuario.username}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{usuario.nombre}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-medium ${
                        usuario.rol === 'Administrador'
                          ? 'bg-blue-100 text-blue-800'
                          : usuario.rol === 'Lider'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {usuario.rol}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {usuario.equipo || usuario.analistaId || '-'}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditar(usuario)}
                        className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                        title="Editar"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleEliminar(usuario.id)}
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
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800">
                {usuarioEditando ? 'Editar Usuario' : 'Nuevo Usuario'}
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
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="usuario"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contraseña <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={mostrarPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarPassword(!mostrarPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {mostrarPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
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
                  placeholder="Nombre completo"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rol <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.rol}
                  onChange={(e) => handleRolChange(e.target.value as Rol)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  {roles.map((rol) => (
                    <option key={rol} value={rol}>
                      {rol}
                    </option>
                  ))}
                </select>
              </div>

              {formData.rol === 'Lider' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Equipo <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.equipo || ''}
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
              )}

              {formData.rol === 'Analista' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Analista Asociado <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.analistaId || ''}
                    onChange={(e) => {
                      const analistaSeleccionado = analistas.find((a) => a.id === e.target.value);
                      setFormData({
                        ...formData,
                        analistaId: e.target.value,
                        equipo: analistaSeleccionado?.equipo,
                      });
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    {analistas.map((analista) => (
                      <option key={analista.id} value={analista.id}>
                        {analista.id} - {analista.nombre} ({analista.equipo})
                      </option>
                    ))}
                  </select>
                </div>
              )}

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
                  {usuarioEditando ? 'Guardar Cambios' : 'Crear Usuario'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsuarios;
