import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { usePeticion } from '../hooks/usePeticion';
import { listarClientes } from '../services/clientesApi';

export default function ListadoClientes() {
  const [parametros, setParametros] = useSearchParams();
  const nombre = parametros.get('nombre') ?? '';
  const consulta = nombre.trim();
  const peticion = useCallback((signal: AbortSignal) => listarClientes(consulta, signal), [consulta]);
  const { cargando, datos: clientes, error, reintentar } = usePeticion(peticion, consulta ? 200 : 0);
  const volver = consulta ? `/clientes?${parametros.toString()}` : '/clientes';

  return (
    <section aria-labelledby="titulo-clientes">
      <div className="cabecera-pagina">
        <h1 id="titulo-clientes">Clientes</h1>
        <p>Consulta y administra la información de tus clientes.</p>
      </div>

      <div className="barra-listado">
        <div className="buscador" role="search">
          <label htmlFor="buscar-nombre" className="solo-lectura">Buscar por nombre</label>
          <input id="buscar-nombre" type="search" maxLength={255}
            value={nombre} placeholder="Buscar por nombre"
            onChange={(evento) => {
              const valor = evento.target.value;
              setParametros(valor ? { nombre: valor } : {}, { replace: true });
            }} />
        </div>
        <Link className="boton boton-principal" to="/clientes/nuevo" state={{ volver }}>
          Nuevo cliente
        </Link>
      </div>

      {cargando && <p className="panel estado" role="status">Cargando clientes…</p>}
      {Boolean(error) && (
        <div className="panel estado">
          <p role="alert">No se pudo cargar el listado. Verifica que el servidor esté disponible.</p>
          <button className="boton boton-secundario" onClick={reintentar}>Reintentar</button>
        </div>
      )}
      {clientes && (
        !clientes.length ? (
          <p className="panel estado" role="status">
            {consulta ? 'No se encontraron clientes con ese nombre.' : 'Todavía no hay clientes registrados.'}
          </p>
        ) : (
          <>
            <div className="panel tabla-clientes">
              <table aria-label="Listado de clientes">
                <thead><tr>
                  <th scope="col">Nombre completo</th>
                  <th scope="col">Teléfono</th>
                  <th scope="col">Correo electrónico</th>
                  <th scope="col">Acciones</th>
                </tr></thead>
                <tbody>{clientes.map((cliente) => (
                  <tr key={cliente.id}>
                    <th scope="row">{cliente.nombre} {cliente.apellido}</th>
                    <td>{cliente.telefono}</td>
                    <td>{cliente.correo ?? 'Sin correo'}</td>
                    <td><Link className="boton boton-secundario boton-detalle"
                      to={`/clientes/${cliente.id}`} state={{ volver }}
                      aria-label={`Ver detalle de ${cliente.nombre} ${cliente.apellido}`}>Ver detalle</Link></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>

            <ul className="tarjetas-clientes" aria-label="Listado de clientes">
              {clientes.map((cliente) => (
                <li key={cliente.id} className="panel tarjeta">
                  <h2>{cliente.nombre} {cliente.apellido}</h2>
                  <dl>
                    <div><dt>Teléfono</dt><dd>{cliente.telefono}</dd></div>
                    <div><dt>Correo electrónico</dt><dd>{cliente.correo ?? 'Sin correo'}</dd></div>
                  </dl>
                  <Link className="boton boton-secundario" to={`/clientes/${cliente.id}`} state={{ volver }}
                    aria-label={`Ver detalle de ${cliente.nombre} ${cliente.apellido}`}>Ver detalle</Link>
                </li>
              ))}
            </ul>
            <p className="recuento" role="status">
              {clientes.length === 1 ? '1 cliente' : `${clientes.length} clientes`}
              {consulta ? ` · Búsqueda: «${consulta}»` : ' en total'}
            </p>
          </>
        )
      )}
    </section>
  );
}
