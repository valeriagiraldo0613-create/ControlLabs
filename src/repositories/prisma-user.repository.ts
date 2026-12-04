import { PrismaClient } from '@prisma/client';
import { isUserRole } from '../auth/roles';
import { AuthUser, UserRepository } from './user.repository';

export class PrismaUserRepository implements UserRepository {
  constructor(private readonly database: PrismaClient) {}

  async isActiveInstructor(id: string): Promise<boolean> {
    const instructor = await this.database.user.findFirst({
      where: { id, rol: 'INSTRUCTOR', activo: true },
      select: { id: true }
    });

    return instructor !== null;
  }

  async findByEmail(email: string): Promise<AuthUser | null> {
    const user = await this.database.user.findUnique({
      where: { email }
    });

    if (!user) return null;

    if (!isUserRole(user.rol)) {
      throw new Error('Rol de usuario no reconocido.');
    }

    return {
      id: user.id,
      email: user.email,
      nombre: user.nombre,
      rol: user.rol,
      activo: user.activo,
      passwordHash: user.passwordHash
    };
  }

  async create(data: {
    nombre: string;
    email: string;
    rol: 'GUARDA' | 'INSTRUCTOR';
    passwordHash: string;
  }): Promise<AuthUser> {
    const user = await this.database.user.create({
      data: {
        nombre: data.nombre,
        email: data.email,
        rol: data.rol,
        passwordHash: data.passwordHash
      }
    });

    return {
      id: user.id,
      email: user.email,
      nombre: user.nombre,
      rol: data.rol,
      activo: user.activo,
      passwordHash: user.passwordHash
    };
  }
}