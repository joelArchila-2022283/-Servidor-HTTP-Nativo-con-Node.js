import { Cliente } from '../models/cliente.model';
import { ClientesService } from '../services/clientes.service';

export class ClientesController {
  
  public static getAll(): { status: number; data: Cliente[] } {
    const clientes = ClientesService.getAll();
    return { status: 200, data: clientes };
  }

  public static getById(id: string | number): { status: number; data: Cliente | { error: string } } {
    const cliente = ClientesService.getById(id);
    if (!cliente) {
      return { status: 404, data: { error: 'Cliente no encontrado' } };
    }
    return { status: 200, data: cliente };
  }

  public static create(body: Partial<Cliente>): { status: number; data: Cliente | { error: string } } {
    try {
      const nuevoCliente = ClientesService.create(body);
      return { status: 201, data: nuevoCliente };
    } catch (error: any) {
      return { status: 400, data: { error: error.message } };
    }
  }

  public static update(id: string | number, body: Partial<Cliente>): { status: number; data: Cliente | { error: string } } {
    try {
      const clienteActualizado = ClientesService.update(id, body);
      return { status: 200, data: clienteActualizado };
    } catch (error: any) {
      const status = error.message === 'Cliente no encontrado' ? 404 : 400;
      return { status, data: { error: error.message } };
    }
  }

  public static delete(id: string | number): { status: number; data: { mensaje: string } | { error: string } } {
    try {
      ClientesService.delete(id);
      return { status: 200, data: { mensaje: 'Cliente eliminado correctamente' } };
    } catch (error: any) {
      return { status: 404, data: { error: error.message } };
    }
  }
}