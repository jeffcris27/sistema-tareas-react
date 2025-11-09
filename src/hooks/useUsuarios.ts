import { useState, useEffect, useCallback } from 'react';
import { Usuario } from '../types';
import { usuariosApi } from '../services/api';

export const useUsuarios = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar todos los usuarios
  const fetchUsuarios = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await usuariosApi.getAll();
      setUsuarios(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar los usuarios');
      console.error('Error fetching usuarios:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Crear un nuevo usuario
  const createUsuario = useCallback(async (usuario: Omit<Usuario, 'id'>): Promise<Usuario | null> => {
    try {
      setError(null);
      const nuevoUsuario = await usuariosApi.create(usuario);
      setUsuarios((prev) => [...prev, nuevoUsuario]);
      return nuevoUsuario;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear el usuario');
      console.error('Error creating usuario:', err);
      return null;
    }
  }, []);

  // Actualizar un usuario existente
  const updateUsuario = useCallback(async (id: string, usuario: Partial<Usuario>): Promise<Usuario | null> => {
    try {
      setError(null);
      const usuarioActualizado = await usuariosApi.update(id, usuario);
      setUsuarios((prev) => prev.map((u) => (u.id === id ? usuarioActualizado : u)));
      return usuarioActualizado;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar el usuario');
      console.error('Error updating usuario:', err);
      return null;
    }
  }, []);

  // Eliminar un usuario
  const deleteUsuario = useCallback(async (id: string): Promise<boolean> => {
    try {
      setError(null);
      await usuariosApi.delete(id);
      setUsuarios((prev) => prev.filter((u) => u.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar el usuario');
      console.error('Error deleting usuario:', err);
      return false;
    }
  }, []);

  // Cargar usuarios al montar el componente
  useEffect(() => {
    fetchUsuarios();
  }, [fetchUsuarios]);

  return {
    usuarios,
    loading,
    error,
    fetchUsuarios,
    createUsuario,
    updateUsuario,
    deleteUsuario,
    setUsuarios,
  };
};
