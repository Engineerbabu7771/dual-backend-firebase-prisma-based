import {
  RepositoryUser,
  RepositoryEmailVerificationToken,
  RepositoryPasswordResetToken,
} from '../types/repository.types.js';

import {
  EmailVerificationToken,
  PasswordResetToken,
  User,
} from '@/prisma/generated/prisma/client.js';

/**
 * Convert Prisma User to Repository User
 */
export function prismaUserToRepositoryUser(prismaUser: User): RepositoryUser {
  return {
    id: prismaUser.id,
    email: prismaUser.email,
    password: prismaUser.password ?? null,
    name: prismaUser.name,
    role: prismaUser.role,
    isVerified: prismaUser.isVerified,
    createdAt: prismaUser.createdAt,
    updatedAt: prismaUser.updatedAt,
  };
}

/**
 * Convert Repository User to Prisma User (for creation/updates)
 */
export function repositoryUserToPrismaUser(
  repositoryUser: RepositoryUser,
): Omit<User, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    email: repositoryUser.email,
    password: repositoryUser.password ?? '',
    name: repositoryUser.name,
    role: 'USER', // Default role
    isVerified: repositoryUser.isVerified,
  };
}

/**
 * Convert Prisma EmailVerificationToken to Repository EmailVerificationToken
 */
export function prismaEmailVerificationTokenToRepository(
  prismaToken: EmailVerificationToken,
): RepositoryEmailVerificationToken {
  return {
    id: prismaToken.id,
    userId: prismaToken.userId,
    code: prismaToken.code,
    expiresAt: prismaToken.expiresAt,
    createdAt: prismaToken.createdAt,
  };
}

/**
 * Convert Repository EmailVerificationToken to Prisma EmailVerificationToken (for creation)
 */
export function repositoryEmailVerificationTokenToPrisma(
  repositoryToken: RepositoryEmailVerificationToken,
): Omit<EmailVerificationToken, 'id' | 'createdAt'> {
  return {
    userId: repositoryToken.userId,
    code: repositoryToken.code,
    expiresAt: repositoryToken.expiresAt,
  };
}

/**
 * Convert Prisma PasswordResetToken to Repository PasswordResetToken
 */
export function prismaPasswordResetTokenToRepository(
  prismaToken: PasswordResetToken,
): RepositoryPasswordResetToken {
  return {
    id: prismaToken.id,
    userId: prismaToken.userId,
    code: prismaToken.code,
    expiresAt: prismaToken.expiresAt,
    createdAt: prismaToken.createdAt,
  };
}

/**
 * Convert Repository PasswordResetToken to Prisma PasswordResetToken (for creation)
 */
export function repositoryPasswordResetTokenToPrisma(
  repositoryToken: RepositoryPasswordResetToken,
): Omit<PasswordResetToken, 'id' | 'createdAt'> {
  return {
    userId: repositoryToken.userId,
    code: repositoryToken.code,
    expiresAt: repositoryToken.expiresAt,
  };
}
