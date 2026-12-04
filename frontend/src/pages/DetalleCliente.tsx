import { Link, useLocation, useParams } from 'react-router-dom';
import { useCliente } from '../hooks/useCliente';
import { rutaListado } from '../services/rutasClientes';

export default function DetalleCliente() {
  const { id } = useParams();
  const { state } = useLocation();
  const volver = rutaListado(state);
  const { datos: cliente, cargando, error, noEncontrado, reintentar } = useCliente(Number(id));
  const aviso = state?.guardado === 'nuevo'
    ? 'Cliente registrado correctamente.'
    : state?.guardado === 'edicion' ? 'Cambios guardados.' : '';

  return (
    <section className="pantalla-angosta" aria-labelledby="titulo-detalle">
      <div className="cabecera-pagina">
        <h1 id="titulo-detalle">Ficha del cliente</h1>
      </div>
      {cargando && <p className="panel estado" role="status">Cargando ficha…</p>}
      {Boolean(error) && <div className="panel estado">
        <p role="alert">{noEncontrado ? 'No se encontró el cliente.' : 'No se pudo cargar la ficha del cliente.'}</p>
        <div className="acciones">
          {!noEncontrado && <button className="boton boton-secundario" onClick={reintentar}>Reintentar</button>}
          <Link className="boton boton-secundario" to={volver}>Volver al listado</Link>
        </div>
      </div>}
      {cliente && (
        <>
          {aviso && <p className="aviso-exito" role="status">{aviso}</p>}
          <div className="panel panel-ficha">
            <dl>
              <div><dt>Nombre</dt><dd>{cliente.nombre}</dd></div>
              <div><dt>Apellido</dt><dd>{cliente.apellido}</dd></div>
              <div><dt>Teléfono</dt><dd>{cliente.telefono}</dd></div>
              <div><dt>Correo electrónico</dt><dd>{cliente.correo ?? 'Sin correo'}</dd></div>
            </dl>
            <div className="acciones">
              <Link className="boton boton-principal" to={`/clientes/${cliente.id}/editar`} state={{ volver }}>Editar cliente</Link>
              <Link className="boton boton-secundario" to={volver}>Volver al listado</Link>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
