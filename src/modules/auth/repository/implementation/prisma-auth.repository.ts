import { SignupInput } from '../../types/auth.types.js';
import { AuthRepository } from '../interfaces/auth-repository.interface.js';
import {
  prismaUserToRepositoryUser,
  repositoryUserToPrismaUser,
  prismaEmailVerificationTokenToRepository,
  repositoryEmailVerificationTokenToPrisma,
  prismaPasswordResetTokenToRepository,
  repositoryPasswordResetTokenToPrisma,
} from '../utils/type-mapper.js';

import { prisma } from '@/src/shared/database/prisma.js';

export class PrismaAuthRepository implements AuthRepository {
  async createUser(data: SignupInput): Promise<ReturnType<typeof prismaUserToRepositoryUser>> {
    const prismaData = repositoryUserToPrismaUser({
      ...data,
      id: '',
      email: data.email,
      password: data.password,
      name: data.name ?? null,
      role: 'USER', // Default role
      isVerified: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const createdUser = await prisma.user.create({ data: prismaData });
    return prismaUserToRepositoryUser(createdUser);
  }

  async findUserByEmail(
    email: string,
  ): Promise<ReturnType<typeof prismaUserToRepositoryUser> | null> {
    const user = await prisma.user.findUnique({ where: { email } });
    return user ? prismaUserToRepositoryUser(user) : null;
  }

  async updateUserPassword(
    userId: string,
    password: string,
  ): Promise<ReturnType<typeof prismaUserToRepositoryUser>> {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { password },
    });
    return prismaUserToRepositoryUser(updatedUser);
  }

  async createPasswordResetCode(
    userId: string,
    code: string,
    expiresAt: Date,
  ): Promise<ReturnType<typeof prismaPasswordResetTokenToRepository>> {
    const prismaData = repositoryPasswordResetTokenToPrisma({
      id: '',
      userId,
      code,
      expiresAt,
      createdAt: new Date(),
    });
    const createdToken = await prisma.passwordResetToken.create({ data: prismaData });
    return prismaPasswordResetTokenToRepository(createdToken);
  }

  async findPasswordResetCode(
    code: string,
    email: string,
  ): Promise<ReturnType<typeof prismaPasswordResetTokenToRepository> | null> {
    const token = await prisma.passwordResetToken.findFirst({
      where: { code, user: { email: email } },
    });
    return token ? prismaPasswordResetTokenToRepository(token) : null;
  }

  async deletePasswordResetCode(id: string): Promise<void> {
    await prisma.passwordResetToken.delete({ where: { id } });
  }

  async findEmailVerificationToken(
    email: string,
    code: string,
  ): Promise<ReturnType<typeof prismaEmailVerificationTokenToRepository> | null> {
    const token = await prisma.emailVerificationToken.findFirst({
      where: { user: { email }, code: code },
    });
    return token ? prismaEmailVerificationTokenToRepository(token) : null;
  }

  async markUserVerified(userId: string): Promise<void> {
    await prisma.user.update({
      where: { id: userId },
      data: { isVerified: true },
    });
  }

  async deleteVerificationToken(id: string): Promise<void> {
    await prisma.emailVerificationToken.delete({
      where: { id },
    });
  }

  async createEmailVerificationToken(
    userId: string,
    code: string,
    expiresAt: Date,
  ): Promise<ReturnType<typeof prismaEmailVerificationTokenToRepository>> {
    const prismaData = repositoryEmailVerificationTokenToPrisma({
      id: '',
      userId,
      code,
      expiresAt,
      createdAt: new Date(),
    });
    const createdToken = await prisma.emailVerificationToken.create({ data: prismaData });
    return prismaEmailVerificationTokenToRepository(createdToken);
  }
}
