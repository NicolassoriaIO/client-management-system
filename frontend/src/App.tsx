import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import ListadoClientes from './pages/ListadoClientes';
import DetalleCliente from './pages/DetalleCliente';
import FormularioCliente from './pages/FormularioCliente';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <header className="encabezado">
        <div className="contenedor encabezado-interior">
          <Link className="marca" to="/clientes">Tienda moda-urbana</Link>
          <span className="modulo">Gestión de clientes</span>
        </div>
      </header>
      <main className="contenedor contenido">
        <Routes>
          <Route path="/" element={<Navigate to="/clientes" replace />} />
          <Route path="/clientes" element={<ListadoClientes />} />
          <Route path="/clientes/nuevo" element={<FormularioCliente />} />
          <Route path="/clientes/:id" element={<DetalleCliente />} />
          <Route path="/clientes/:id/editar" element={<FormularioCliente />} />
          <Route path="*" element={
            <section className="panel estado">
              <h1>Página no encontrada</h1>
              <Link className="boton boton-secundario" to="/clientes">Volver al listado</Link>
            </section>
          } />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
