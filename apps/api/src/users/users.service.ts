import { ConflictException, Injectable } from '@nestjs/common';
import { Prisma, type User } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

export interface GoogleProfile {
  googleId: string;
  email: string;
  name: string;
  picture: string | null;
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  /** Cria o usuário no primeiro login e atualiza o perfil nos seguintes. */
  async upsertFromGoogle(profile: GoogleProfile): Promise<User> {
    const { googleId, ...data } = profile;
    try {
      return await this.prisma.user.upsert({
        where: { googleId },
        create: { googleId, ...data },
        update: data,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        // Não vinculamos contas pelo e-mail: um endereço pode mudar de dono.
        throw new ConflictException('E-mail já vinculado a outra conta Google');
      }
      throw error;
    }
  }
}
