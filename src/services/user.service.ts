
import bcrypt from 'bcryptjs';
import { ICreateUserDTO } from '../dtos/user.dto';
import { DomainError } from '../errors/domain.error';
import { UserRepository } from '../repositories/user.repository';

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(data: ICreateUserDTO) {
    const nombre = data.nombre.trim();
    const email = data.email.trim().toLowerCase();

    if (!nombre || !email || !data.password) {
      throw new DomainError('VALIDATION_ERROR', 'Todos los campos son obligatorios.');
    }

    if (data.password.length < 8) {
      throw new DomainError('VALIDATION_ERROR', 'La contraseña debe tener al menos 8 caracteres.');
    }

    if (!['GUARDA', 'INSTRUCTOR'].includes(data.rol)) {
      throw new DomainError('VALIDATION_ERROR', 'El rol seleccionado no es válido.');
    }

    const existingUser = await this.userRepository.findByEmail(email);

    if (existingUser) {
      throw new DomainError('CONFLICT', 'El correo electrónico ya está registrado.');
    }

    const passwordHash = await bcrypt.hash(data.password, 12);

    const user = await this.userRepository.create({
      nombre,
      email,
      rol: data.rol,
      passwordHash
    });

    return {
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol,
      activo: user.activo
    };
  }
}
