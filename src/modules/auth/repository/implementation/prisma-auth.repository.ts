import { SignupInput } from '../../types/auth.types.js';
import { AuthRepository } from '../interfaces/auth-repository.interface.js';

import {
  EmailVerificationToken,
  PasswordResetToken,
  User,
} from '@/prisma/generated/prisma/client.js';
import { prisma } from '@/src/shared/database/prisma.js';

export class PrismaAuthRepository implements AuthRepository {
  async createUser(data: SignupInput): Promise<User> {
    return await prisma.user.create({ data });
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({ where: { email } });
  }

  async updateUserPassword(userId: string, password: string): Promise<User> {
    return await prisma.user.update({ where: { id: userId }, data: { password } });
  }

  async createPasswordResetCode(
    userId: string,
    code: string,
    expiresAt: Date,
  ): Promise<PasswordResetToken> {
    return await prisma.passwordResetToken.create({
      data: { userId, code, expiresAt },
    });
  }

  async findPasswordResetCode(
    code: string,
    email: string,
  ): Promise<PasswordResetToken | null> {
    return await prisma.passwordResetToken.findFirst({ where: { code, user: { email: email } } });
  }

  async deletePasswordResetCode(id: string): Promise<void> {
    await prisma.passwordResetToken.delete({ where: { id } });
  }

  async findEmailVerificationToken(
    email: string,
    code: string,
  ): Promise<EmailVerificationToken | null> {
    return await prisma.emailVerificationToken.findFirst({
      where: { user: { email }, code: code },
    });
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
  ): Promise<EmailVerificationToken> {
    return await prisma.emailVerificationToken.create({
      data: {
        userId,
        code,
        expiresAt,
      },
    });
  }
}