import { Producto } from '../models/producto.model';
import { ProductosService } from '../services/productos.service';

export class ProductosController {
  
  public static getAll(): { status: number; data: Producto[] } {
    const productos = ProductosService.getAll();
    return { status: 200, data: productos };
  }

  public static getById(id: string | number): { status: number; data: Producto | { error: string } } {
    const producto = ProductosService.getById(id);
    if (!producto) {
      return { status: 404, data: { error: 'Producto no encontrado' } };
    }
    return { status: 200, data: producto };
  }

  public static create(body: Partial<Producto>): { status: number; data: Producto | { error: string } } {
    try {
      const nuevoProducto = ProductosService.create(body);
      return { status: 201, data: nuevoProducto };
    } catch (error: any) {
      return { status: 400, data: { error: error.message } };
    }
  }

  public static update(id: string | number, body: Partial<Producto>): { status: number; data: Producto | { error: string } } {
    try {
      const productoActualizado = ProductosService.update(id, body);
      return { status: 200, data: productoActualizado };
    } catch (error: any) {
      const status = error.message === 'Producto no encontrado' ? 404 : 400;
      return { status, data: { error: error.message } };
    }
  }

  public static delete(id: string | number): { status: number; data: { mensaje: string } | { error: string } } {
    try {
      ProductosService.delete(id);
      return { status: 200, data: { mensaje: 'Producto eliminado correctamente' } };
    } catch (error: any) {
      return { status: 404, data: { error: error.message } };
    }
  }
}