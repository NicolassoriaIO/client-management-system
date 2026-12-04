export type Cliente = {
  id: number;
  nombre: string;
  apellido: string;
  telefono: string;
  correo: string | null;
};

export type DatosCliente = Omit<Cliente, 'id'>;
