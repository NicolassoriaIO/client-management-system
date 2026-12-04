export function rutaListado(estado: unknown) {
  if (estado && typeof estado === 'object' && 'volver' in estado && typeof estado.volver === 'string') {
    if (estado.volver.startsWith('/clientes?')) return estado.volver;
  }
  return '/clientes';
}
