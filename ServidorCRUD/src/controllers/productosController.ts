import fs from 'fs';
import path from 'path';
import { Producto } from '../models/producto.model';

const filePath = path.join(__dirname, '../data/productos.json');

const getProductosData = (): Producto[] => {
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

const saveProductosData = (productos: Producto[]): void => {
  fs.writeFileSync(filePath, JSON.stringify(productos, null, 2), 'utf-8');
};

export class ProductosController {
  
  // GET /productos
  public static getAll(): { status: number; data: Producto[] } {
    const productos = getProductosData();
    return { status: 200, data: productos };
  }

  // GET /productos/:id
  public static getById(id: string | number): { status: number; data: Producto | { error: string } } {
    const productos = getProductosData();
    const producto = productos.find((p) => String(p.id) === String(id));

    if (!producto) {
      return { status: 404, data: { error: 'Producto no encontrado' } };
    }

    return { status: 200, data: producto };
  }

  // POST /productos
  public static create(body: Partial<Producto>): { status: number; data: Producto | { error: string } } {
    const productos = getProductosData();
    const { id, nombre, descripcion, precio, stock, categoria, estado } = body;

    // Validaciones 
    if (id === undefined || id === null || String(id).trim() === '') {
      return { status: 400, data: { error: 'El ID es obligatorio' } };
    }

    if (productos.some((p) => String(p.id) === String(id))) {
      return { status: 400, data: { error: 'El ID ingresado ya existe' } };
    }

    if (!nombre || nombre.trim() === '') {
      return { status: 400, data: { error: 'El nombre del producto no puede estar vacío' } };
    }

    if (!categoria || categoria.trim() === '') {
      return { status: 400, data: { error: 'La categoría no puede estar vacía' } };
    }

    if (precio === undefined || precio < 0) {
      return { status: 400, data: { error: 'El precio no puede ser negativo' } };
    }

    if (stock === undefined || stock < 0) {
      return { status: 400, data: { error: 'El stock no puede ser negativo' } };
    }

    const nuevoProducto: Producto = {
      id,
      nombre: nombre.trim(),
      descripcion: descripcion ? descripcion.trim() : '',
      precio: Number(precio),
      stock: Number(stock),
      categoria: categoria.trim(),
      estado: estado !== undefined ? Boolean(estado) : true,
    };

    productos.push(nuevoProducto);
    saveProductosData(productos);

    return { status: 201, data: nuevoProducto };
  }

  // PUT /productos/:id
  public static update(id: string | number, body: Partial<Producto>): { status: number; data: Producto | { error: string } } {
    const productos = getProductosData();
    const index = productos.findIndex((p) => String(p.id) === String(id));

    if (index === -1) {
      return { status: 404, data: { error: 'Producto no encontrado' } };
    }

    const { nombre, descripcion, precio, stock, categoria, estado } = body;

    // Validaciones si se envían los campos
    if (nombre !== undefined && nombre.trim() === '') {
      return { status: 400, data: { error: 'El nombre del producto no puede estar vacío' } };
    }

    if (categoria !== undefined && categoria.trim() === '') {
      return { status: 400, data: { error: 'La categoría no puede estar vacía' } };
    }

    if (precio !== undefined && precio < 0) {
      return { status: 400, data: { error: 'El precio no puede ser negativo' } };
    }

    if (stock !== undefined && stock < 0) {
      return { status: 400, data: { error: 'El stock no puede ser negativo' } };
    }

    // Actualizar producto
    const productoActual = productos[index];
    const productoActualizado: Producto = {
      ...productoActual,
      ...(nombre !== undefined && { nombre: nombre.trim() }),
      ...(descripcion !== undefined && { descripcion: descripcion.trim() }),
      ...(precio !== undefined && { precio: Number(precio) }),
      ...(stock !== undefined && { stock: Number(stock) }),
      ...(categoria !== undefined && { categoria: categoria.trim() }),
      ...(estado !== undefined && { estado: Boolean(estado) }),
    };

    productos[index] = productoActualizado;
    saveProductosData(productos);

    return { status: 200, data: productoActualizado };
  }

  // DELETE /productos/:id
  public static delete(id: string | number): { status: number; data: { mensaje: string } | { error: string } } {
    const productos = getProductosData();
    const index = productos.findIndex((p) => String(p.id) === String(id));

    if (index === -1) {
      return { status: 404, data: { error: 'Producto no encontrado' } };
    }

    productos.splice(index, 1);
    saveProductosData(productos);

    return { status: 200, data: { mensaje: 'Producto eliminado correctamente' } };
  }
}