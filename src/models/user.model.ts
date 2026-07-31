export interface User {
  id: string;
  email: string;
  nombre: string;
  rol: 'admin' | 'auditor' | 'user';
  area: string;
  activo: boolean;
  contrasenha: string;
  uid?: string;
  fechaCreacion?: string;
  fechaActualizacion?: string;
}

export interface CreateUserDto {
  email: string;
  nombre: string;
  contrasenha: string;
  rol: 'admin' | 'auditor' | 'user';
  area: string;
  sendWelcomeEmail?: boolean;
}

export interface UpdateUserDto {
  email?: string;
  nombre?: string;
  rol?: 'admin' | 'auditor' | 'user';
  area?: string;
  activo?: boolean;
  contrasenha?: string;
}
