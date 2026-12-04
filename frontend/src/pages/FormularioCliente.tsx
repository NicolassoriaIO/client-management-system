import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useCliente } from '../hooks/useCliente';
import { actualizarCliente, crearCliente, ErrorApi } from '../services/clientesApi';
import { rutaListado } from '../services/rutasClientes';
import type { Cliente, DatosCliente } from '../types/cliente';

const campos = [
  { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocompletar: 'given-name' },
  { nombre: 'apellido', etiqueta: 'Apellido', tipo: 'text', autocompletar: 'family-name' },
  { nombre: 'telefono', etiqueta: 'Teléfono', tipo: 'tel', autocompletar: 'tel' },
  { nombre: 'correo', etiqueta: 'Correo electrónico', tipo: 'email', autocompletar: 'email' },
] as const;

type Campo = typeof campos[number]['nombre'];
type Errores = Partial<Record<Campo, string>>;

export default function FormularioCliente() {
  const { id } = useParams();
  const { state } = useLocation();
  const volver = rutaListado(state);
  const esEdicion = id !== undefined;
  const { datos: cliente, cargando, error, noEncontrado, reintentar } = useCliente(esEdicion ? Number(id) : undefined);

  return (
    <section className="pantalla-angosta" aria-labelledby="titulo-formulario">
      <div className="cabecera-pagina">
        <h1 id="titulo-formulario">{esEdicion ? 'Editar cliente' : 'Nuevo cliente'}</h1>
      </div>
      {cargando && <p className="panel estado" role="status">Cargando información del cliente…</p>}
      {Boolean(error) && (
        <div className="panel estado">
          <p role="alert">{noEncontrado ? 'No se encontró el cliente.' : 'No se pudo cargar la información del cliente.'}</p>
          <div className="acciones">
            {!noEncontrado && <button className="boton boton-secundario" onClick={reintentar}>Reintentar</button>}
            <Link className="boton boton-secundario" to={volver}>Volver al listado</Link>
          </div>
        </div>
      )}
      {(!esEdicion || cliente) && <CamposCliente key={cliente?.id ?? 'nuevo'} cliente={cliente} volver={volver} />}
    </section>
  );
}

function CamposCliente({ cliente, volver }: { cliente?: Cliente; volver: string }) {
  const navegar = useNavigate();
  const [valores, setValores] = useState({
    nombre: cliente?.nombre ?? '',
    apellido: cliente?.apellido ?? '',
    telefono: cliente?.telefono ?? '',
    correo: cliente?.correo ?? '',
  });
  const [errores, setErrores] = useState<Errores>({});
  const [mensaje, setMensaje] = useState('');
  const [guardando, setGuardando] = useState(false);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (guardando) return;
    setMensaje('');

    const datos: DatosCliente = {
      nombre: valores.nombre.trim(),
      apellido: valores.apellido.trim(),
      telefono: valores.telefono.trim(),
      correo: valores.correo.trim() || null,
    };
    const siguientes: Errores = {};
    for (const { nombre, etiqueta } of campos) {
      const valor = datos[nombre];
      if (nombre !== 'correo' && !valor) {
        siguientes[nombre] = `Completa el campo ${etiqueta.toLocaleLowerCase('es')}.`;
      } else if (valor && valor.length > 255) {
        siguientes[nombre] = 'Escribe un máximo de 255 caracteres.';
      } else if (nombre === 'correo' && valor && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
        siguientes.correo = 'Escribe un correo válido, como nombre@ejemplo.com.';
      }
    }
    setErrores(siguientes);

    const primero = campos.find(({ nombre }) => siguientes[nombre]);
    if (primero) {
      evento.currentTarget.querySelector<HTMLInputElement>(`[name="${primero.nombre}"]`)?.focus();
      return;
    }

    const cambios: Partial<DatosCliente> = {};
    if (cliente) {
      for (const { nombre } of campos) {
        if (datos[nombre] === cliente[nombre]) continue;
        if (nombre === 'correo') cambios.correo = datos.correo;
        else cambios[nombre] = datos[nombre];
      }
      if (!Object.keys(cambios).length) {
        setMensaje('No hay cambios por guardar.');
        return;
      }
    }

    setGuardando(true);
    try {
      const guardado = cliente ? await actualizarCliente(cliente.id, cambios) : await crearCliente(datos);
      navegar(`/clientes/${guardado.id}`, {
        replace: true,
        state: { volver, guardado: cliente ? 'edicion' : 'nuevo' },
      });
    } catch (error) {
      if (error instanceof ErrorApi && error.estado === 400) {
        setMensaje('La API rechazó los datos. Revisa el formato de los campos e inténtalo de nuevo.');
      } else if (error instanceof ErrorApi && error.estado === 404) {
        setMensaje('El cliente ya no existe. Vuelve al listado para continuar.');
      } else {
        setMensaje('No se pudo guardar. Verifica la conexión y vuelve a intentarlo.');
      }
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form className="panel formulario" noValidate onSubmit={guardar}>
      {campos.map(({ nombre, etiqueta, tipo, autocompletar }) => (
        <div className="campo" key={nombre}>
          <label htmlFor={nombre}>{etiqueta}{nombre === 'correo' ? ' (opcional)' : ' *'}</label>
          <input
            id={nombre}
            name={nombre}
            type={tipo}
            autoComplete={autocompletar}
            required={nombre !== 'correo'}
            maxLength={255}
            value={valores[nombre]}
            aria-invalid={errores[nombre] ? true : undefined}
            aria-describedby={errores[nombre] ? `${nombre}-error` : undefined}
            onChange={(evento) => {
              setValores({ ...valores, [nombre]: evento.target.value });
              if (errores[nombre]) setErrores({ ...errores, [nombre]: undefined });
              if (mensaje) setMensaje('');
            }}
          />
          {errores[nombre] && <p id={`${nombre}-error`} className="error-campo" role="alert">{errores[nombre]}</p>}
        </div>
      ))}
      <p className="nota-campos">* Campos obligatorios.</p>
      {mensaje && <p className="mensaje-formulario" role="status">{mensaje}</p>}
      <div className="acciones">
        <button type="submit" className="boton boton-principal" disabled={guardando}>
          {guardando ? 'Guardando…' : cliente ? 'Guardar cambios' : 'Guardar cliente'}
        </button>
        <Link className="boton boton-secundario" to={cliente ? `/clientes/${cliente.id}` : volver}
          state={{ volver }}>Cancelar</Link>
      </div>
    </form>
  );
}
