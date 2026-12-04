import { useEffect, useState } from 'react';

type Peticion<T> = (signal: AbortSignal) => Promise<T>;
type Resultado<T> = { datos: T; error?: never } | { error: unknown; datos?: never };

export function usePeticion<T>(peticion: Peticion<T>, espera = 0) {
  const [revision, setRevision] = useState(0);
  const [resultado, setResultado] = useState<{
    peticion: Peticion<T>;
    revision: number;
    valor: Resultado<T>;
  }>();

  useEffect(() => {
    const controlador = new AbortController();
    const temporizador = window.setTimeout(() => {
      peticion(controlador.signal).then(
        (datos) => {
          if (!controlador.signal.aborted) setResultado({ peticion, revision, valor: { datos } });
        },
        (error: unknown) => {
          if (!controlador.signal.aborted) setResultado({ peticion, revision, valor: { error } });
        },
      );
    }, espera);
    return () => {
      window.clearTimeout(temporizador);
      controlador.abort();
    };
  }, [peticion, revision, espera]);

  const actual = resultado?.peticion === peticion && resultado.revision === revision
    ? resultado.valor
    : undefined;

  return {
    cargando: !actual,
    datos: actual?.datos,
    error: actual?.error,
    reintentar: () => setRevision((valor) => valor + 1),
  };
}
