import { useState, useEffect, useCallback } from 'react';
import { EstadoProceso, EstadoSolucion } from '../types';
import { estadosApi } from '../services/api';

export const useEstados = () => {
  const [estadosProceso, setEstadosProceso] = useState<EstadoProceso[]>([]);
  const [estadosSolucion, setEstadosSolucion] = useState<EstadoSolucion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar estados de proceso
  const fetchEstadosProceso = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await estadosApi.getEstadosProceso();
      setEstadosProceso(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar estados de proceso');
      console.error('Error fetching estados proceso:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Cargar estados de solución
  const fetchEstadosSolucion = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await estadosApi.getEstadosSolucion();
      setEstadosSolucion(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar estados de solución');
      console.error('Error fetching estados solucion:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Cargar todos los estados al montar
  const fetchEstados = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      await Promise.all([fetchEstadosProceso(), fetchEstadosSolucion()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar los estados');
      console.error('Error fetching estados:', err);
    } finally {
      setLoading(false);
    }
  }, [fetchEstadosProceso, fetchEstadosSolucion]);

  // Cargar estados al montar el componente
  useEffect(() => {
    fetchEstados();
  }, [fetchEstados]);

  return {
    estadosProceso,
    estadosSolucion,
    loading,
    error,
    fetchEstados,
    fetchEstadosProceso,
    fetchEstadosSolucion,
  };
};
