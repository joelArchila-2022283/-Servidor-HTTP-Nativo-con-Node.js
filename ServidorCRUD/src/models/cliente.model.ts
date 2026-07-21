export interface Cliente {
  id: number | string;
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  direccion: string;
  estado: boolean;
}