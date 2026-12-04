import { useCallback } from 'react';
import { ErrorApi, obtenerCliente } from '../services/clientesApi';
import type { Cliente } from '../types/cliente';
import { usePeticion } from './usePeticion';

export function useCliente(id: number | undefined) {
  const peticion = useCallback((signal: AbortSignal): Promise<Cliente | undefined> => {
    if (id === undefined) return Promise.resolve(undefined);
    if (!Number.isSafeInteger(id) || id < 1) return Promise.reject(new ErrorApi(404));
    return obtenerCliente(id, signal);
  }, [id]);

  const resultado = usePeticion(peticion);
  return {
    ...resultado,
    cargando: id !== undefined && resultado.cargando,
    noEncontrado: resultado.error instanceof ErrorApi && resultado.error.estado === 404,
  };
}
