export interface Producto {
  id: number | string;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria: string;
  estado: boolean;
}