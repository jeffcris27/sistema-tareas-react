import { useState, useEffect, useCallback } from 'react';
import { EquipoData } from '../components/AdminEquipos';
import { equiposApi } from '../services/api';

export const useEquipos = () => {
  const [equipos, setEquipos] = useState<EquipoData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar todos los equipos
  const fetchEquipos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await equiposApi.getAll();
      setEquipos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar los equipos');
      console.error('Error fetching equipos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Crear un nuevo equipo
  const createEquipo = useCallback(async (equipo: EquipoData): Promise<EquipoData | null> => {
    try {
      setError(null);
      const nuevoEquipo = await equiposApi.create(equipo);
      setEquipos((prev) => [...prev, nuevoEquipo]);
      return nuevoEquipo;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear el equipo');
      console.error('Error creating equipo:', err);
      return null;
    }
  }, []);

  // Actualizar un equipo existente
  const updateEquipo = useCallback(async (nombre: string, equipo: Partial<EquipoData>): Promise<EquipoData | null> => {
    try {
      setError(null);
      const equipoActualizado = await equiposApi.update(nombre, equipo);
      setEquipos((prev) => prev.map((e) => (e.nombre === nombre ? equipoActualizado : e)));
      return equipoActualizado;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar el equipo');
      console.error('Error updating equipo:', err);
      return null;
    }
  }, []);

  // Eliminar un equipo
  const deleteEquipo = useCallback(async (nombre: string): Promise<boolean> => {
    try {
      setError(null);
      await equiposApi.delete(nombre);
      setEquipos((prev) => prev.filter((e) => e.nombre !== nombre));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar el equipo');
      console.error('Error deleting equipo:', err);
      return false;
    }
  }, []);

  // Cargar equipos al montar el componente
  useEffect(() => {
    fetchEquipos();
  }, [fetchEquipos]);

  return {
    equipos,
    loading,
    error,
    fetchEquipos,
    createEquipo,
    updateEquipo,
    deleteEquipo,
    setEquipos,
  };
};
