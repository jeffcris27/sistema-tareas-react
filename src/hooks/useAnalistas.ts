import { useState, useEffect, useCallback } from 'react';
import { Analista } from '../types';
import { analistasApi } from '../services/api';

export const useAnalistas = () => {
  const [analistas, setAnalistas] = useState<Analista[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar todos los analistas
  const fetchAnalistas = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await analistasApi.getAll();
      setAnalistas(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar los analistas');
      console.error('Error fetching analistas:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Crear un nuevo analista
  const createAnalista = useCallback(async (analista: Analista): Promise<Analista | null> => {
    try {
      setError(null);
      const nuevoAnalista = await analistasApi.create(analista);
      setAnalistas((prev) => [...prev, nuevoAnalista]);
      return nuevoAnalista;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear el analista');
      console.error('Error creating analista:', err);
      return null;
    }
  }, []);

  // Actualizar un analista existente
  const updateAnalista = useCallback(async (id: string, analista: Partial<Analista>): Promise<Analista | null> => {
    try {
      setError(null);
      const analistaActualizado = await analistasApi.update(id, analista);
      setAnalistas((prev) => prev.map((a) => (a.id === id ? analistaActualizado : a)));
      return analistaActualizado;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar el analista');
      console.error('Error updating analista:', err);
      return null;
    }
  }, []);

  // Eliminar un analista
  const deleteAnalista = useCallback(async (id: string): Promise<boolean> => {
    try {
      setError(null);
      await analistasApi.delete(id);
      setAnalistas((prev) => prev.filter((a) => a.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar el analista');
      console.error('Error deleting analista:', err);
      return false;
    }
  }, []);

  // Cargar analistas al montar el componente
  useEffect(() => {
    fetchAnalistas();
  }, [fetchAnalistas]);

  return {
    analistas,
    loading,
    error,
    fetchAnalistas,
    createAnalista,
    updateAnalista,
    deleteAnalista,
    setAnalistas,
  };
};
