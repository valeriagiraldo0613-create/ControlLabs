export interface ICreateUserDTO {
  nombre: string;
  email: string;
  password: string;
  rol: 'GUARDA' | 'INSTRUCTOR';
}