import fs from 'fs';
import path from 'path';
import { Cliente } from '../models/cliente.model';

const filePath = path.join(__dirname, '../data/clientes.json');

const getClientesData = (): Cliente[] => {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([], null, 2));
      return [];
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (error) {
    return [];
  }
};

const saveClientesData = (clientes: Cliente[]): void => {
  fs.writeFileSync(filePath, JSON.stringify(clientes, null, 2), 'utf-8');
};

export class ClientesService {

  public static getAll(): Cliente[] {
    return getClientesData();
  }

  public static getById(id: string | number): Cliente | null {
    const clientes = getClientesData();
    const cliente = clientes.find((c) => String(c.id) === String(id));
    return cliente || null;
  }

  public static create(body: Partial<Cliente>): Cliente {
    const clientes = getClientesData();
    const { id, nombre, apellido, correo, telefono, direccion, estado } = body;

    // Validaciones
    if (id === undefined || id === null || String(id).trim() === '') {
      throw new Error('El ID es obligatorio');
    }

    if (clientes.some((c) => String(c.id) === String(id))) {
      throw new Error('El ID ingresado ya existe');
    }

    if (!nombre || nombre.trim() === '') {
      throw new Error('El nombre no puede estar vacío');
    }

    if (!apellido || apellido.trim() === '') {
      throw new Error('El apellido no puede estar vacío');
    }

    if (!correo || correo.trim() === '') {
      throw new Error('El correo no puede estar vacío');
    }

    if (clientes.some((c) => c.correo.toLowerCase() === correo.trim().toLowerCase())) {
      throw new Error('El correo ingresado ya está registrado');
    }

    if (!telefono || telefono.trim() === '') {
      throw new Error('El teléfono no puede estar vacío');
    }

    const nuevoCliente: Cliente = {
      id,
      nombre: nombre.trim(),
      apellido: apellido.trim(),
      correo: correo.trim().toLowerCase(),
      telefono: telefono.trim(),
      direccion: direccion ? direccion.trim() : '',
      estado: estado !== undefined ? Boolean(estado) : true,
    };

    clientes.push(nuevoCliente);
    saveClientesData(clientes);

    return nuevoCliente;
  }

  public static update(id: string | number, body: Partial<Cliente>): Cliente {
    const clientes = getClientesData();
    const index = clientes.findIndex((c) => String(c.id) === String(id));

    if (index === -1) {
      throw new Error('Cliente no encontrado');
    }

    const { nombre, apellido, correo, telefono, direccion, estado } = body;

    if (nombre !== undefined && nombre.trim() === '') {
      throw new Error('El nombre no puede estar vacío');
    }

    if (apellido !== undefined && apellido.trim() === '') {
      throw new Error('El apellido no puede estar vacío');
    }

    if (correo !== undefined && correo.trim() === '') {
      throw new Error('El correo no puede estar vacío');
    }

    if (
      correo !== undefined &&
      clientes.some((c) => String(c.id) !== String(id) && c.correo.toLowerCase() === correo.trim().toLowerCase())
    ) {
      throw new Error('El correo ingresado ya está registrado por otro cliente');
    }

    if (telefono !== undefined && telefono.trim() === '') {
      throw new Error('El teléfono no puede estar vacío');
    }

    const clienteActual = clientes[index];
    const clienteActualizado: Cliente = {
      ...clienteActual,
      ...(nombre !== undefined && { nombre: nombre.trim() }),
      ...(apellido !== undefined && { apellido: apellido.trim() }),
      ...(correo !== undefined && { correo: correo.trim().toLowerCase() }),
      ...(telefono !== undefined && { telefono: telefono.trim() }),
      ...(direccion !== undefined && { direccion: direccion.trim() }),
      ...(estado !== undefined && { estado: Boolean(estado) }),
    };

    clientes[index] = clienteActualizado;
    saveClientesData(clientes);

    return clienteActualizado;
  }

  public static delete(id: string | number): void {
    const clientes = getClientesData();
    const index = clientes.findIndex((c) => String(c.id) === String(id));

    if (index === -1) {
      throw new Error('Cliente no encontrado');
    }

    clientes.splice(index, 1);
    saveClientesData(clientes);
  }
}