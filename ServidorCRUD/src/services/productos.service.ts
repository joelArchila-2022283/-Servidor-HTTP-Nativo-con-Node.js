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

export class ProductosService {

  public static getAll(): Producto[] {
    return getProductosData();
  }

  public static getById(id: string | number): Producto | null {
    const productos = getProductosData();
    const producto = productos.find((p) => String(p.id) === String(id));
    return producto || null;
  }

  public static create(body: Partial<Producto>): Producto {
    const productos = getProductosData();
    const { id, nombre, descripcion, precio, stock, categoria, estado } = body;

    // Validaciones
    if (id === undefined || id === null || String(id).trim() === '') {
      throw new Error('El ID es obligatorio');
    }

    if (productos.some((p) => String(p.id) === String(id))) {
      throw new Error('El ID ingresado ya existe');
    }

    if (!nombre || nombre.trim() === '') {
      throw new Error('El nombre del producto no puede estar vacío');
    }

    if (!categoria || categoria.trim() === '') {
      throw new Error('La categoría no puede estar vacía');
    }

    if (precio === undefined || precio < 0) {
      throw new Error('El precio no puede ser negativo');
    }

    if (stock === undefined || stock < 0) {
      throw new Error('El stock no puede ser negativo');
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

    return nuevoProducto;
  }

  public static update(id: string | number, body: Partial<Producto>): Producto {
    const productos = getProductosData();
    const index = productos.findIndex((p) => String(p.id) === String(id));

    if (index === -1) {
      throw new Error('Producto no encontrado');
    }

    const { nombre, descripcion, precio, stock, categoria, estado } = body;

    if (nombre !== undefined && nombre.trim() === '') {
      throw new Error('El nombre del producto no puede estar vacío');
    }

    if (categoria !== undefined && categoria.trim() === '') {
      throw new Error('La categoría no puede estar vacía');
    }

    if (precio !== undefined && precio < 0) {
      throw new Error('El precio no puede ser negativo');
    }

    if (stock !== undefined && stock < 0) {
      throw new Error('El stock no puede ser negativo');
    }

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

    return productoActualizado;
  }

  public static delete(id: string | number): void {
    const productos = getProductosData();
    const index = productos.findIndex((p) => String(p.id) === String(id));

    if (index === -1) {
      throw new Error('Producto no encontrado');
    }

    productos.splice(index, 1);
    saveProductosData(productos);
  }
}