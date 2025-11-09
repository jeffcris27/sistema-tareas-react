import { useState, useEffect, useCallback } from 'react';
import { Tarea } from '../types';
import { tareasApi } from '../services/api';

export const useTareas = () => {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar todas las tareas
  const fetchTareas = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await tareasApi.getAll();
      setTareas(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar las tareas');
      console.error('Error fetching tareas:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Crear una nueva tarea
  const createTarea = useCallback(async (tarea: Omit<Tarea, 'id'>): Promise<Tarea | null> => {
    try {
      setError(null);
      const nuevaTarea = await tareasApi.create(tarea);
      setTareas((prev) => [...prev, nuevaTarea]);
      return nuevaTarea;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear la tarea');
      console.error('Error creating tarea:', err);
      return null;
    }
  }, []);

  // Actualizar una tarea existente
  const updateTarea = useCallback(async (id: string, tarea: Partial<Tarea>): Promise<Tarea | null> => {
    try {
      setError(null);
      const tareaActualizada = await tareasApi.update(id, tarea);
      setTareas((prev) => prev.map((t) => (t.id === id ? tareaActualizada : t)));
      return tareaActualizada;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar la tarea');
      console.error('Error updating tarea:', err);
      return null;
    }
  }, []);

  // Eliminar una tarea
  const deleteTarea = useCallback(async (id: string): Promise<boolean> => {
    try {
      setError(null);
      await tareasApi.delete(id);
      setTareas((prev) => prev.filter((t) => t.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar la tarea');
      console.error('Error deleting tarea:', err);
      return false;
    }
  }, []);

  // Cargar tareas al montar el componente
  useEffect(() => {
    fetchTareas();
  }, [fetchTareas]);

  return {
    tareas,
    loading,
    error,
    fetchTareas,
    createTarea,
    updateTarea,
    deleteTarea,
    setTareas,
  };
};
