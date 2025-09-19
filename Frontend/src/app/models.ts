
export interface Habitacion {
  habitacionId?: number;
  numero: string;
  tipo: string;
  precio: number;
  disponible: boolean;
}
export interface Huesped {
  huespedId?: number;
  nombre: string;
  apellido: string;
  email?: string | null;
  telefono?: string | null;
}
export interface Reserva {
  reservaId?: number;
  habitacionId: number;
  huespedId: number;
  checkIn: string;
  checkOut: string;
  estado: string;
  habitacion?: Habitacion;
  huesped?: Huesped;
}
