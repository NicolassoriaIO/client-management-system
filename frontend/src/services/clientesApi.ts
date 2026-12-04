import type { Cliente, DatosCliente } from '../types/cliente';

const API_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

export class ErrorApi extends Error {
  readonly estado: number;

  constructor(estado: number) {
    super(`La API respondió con el código ${estado}.`);
    this.estado = estado;
  }
}

async function solicitar<T>(ruta: string, opciones?: RequestInit): Promise<T> {
  const respuesta = await fetch(`${API_URL}${ruta}`, opciones);
  if (!respuesta.ok) throw new ErrorApi(respuesta.status);
  return respuesta.json();
}

export function listarClientes(nombre = '', signal?: AbortSignal) {
  const consulta = new URLSearchParams();
  if (nombre) consulta.set('nombre', nombre);
  const parametros = consulta.toString();
  return solicitar<Cliente[]>(`/clientes${parametros ? `?${parametros}` : ''}`, { signal });
}

export function obtenerCliente(id: number, signal?: AbortSignal) {
  return solicitar<Cliente>(`/clientes/${id}`, { signal });
}

function enviarCliente(ruta: string, metodo: 'POST' | 'PATCH', datos: Partial<DatosCliente>) {
  return solicitar<Cliente>(ruta, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });
}

export function crearCliente(datos: DatosCliente) {
  return enviarCliente('/clientes', 'POST', datos);
}

export function actualizarCliente(id: number, datos: Partial<DatosCliente>) {
  return enviarCliente(`/clientes/${id}`, 'PATCH', datos);
}
