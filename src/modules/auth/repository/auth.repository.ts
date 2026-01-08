import { SignupInput } from '../types/auth.types.js';

import { FirebaseAuthRepository } from './implementation/firebase-auth.repository.js';
import { PrismaAuthRepository } from './implementation/prisma-auth.repository.js';

import {
  EmailVerificationToken,
  PasswordResetToken,
  User,
} from '@/prisma/generated/prisma/client.js';
import { env } from '@/src/config/env.config.js';


export const authRepository =
  env.DB_WAY === 'firebase'
    ? new FirebaseAuthRepository()
    : new PrismaAuthRepository();

export const createUserRepository = async (data: SignupInput): Promise<User> => {
  return await authRepository.createUser(data);
};

export const findUserByEmailRepository = async (email: string): Promise<User | null> => {
  return await authRepository.findUserByEmail(email);
};

export const updateUserPasswordRepository = async (
  userId: string,
  password: string,
): Promise<User> => {
  return await authRepository.updateUserPassword(userId, password);
};

export const createPasswordResetCodeRepository = async (
  userId: string,
  code: string,
  expiresAt: Date,
): Promise<PasswordResetToken> => {
  return await authRepository.createPasswordResetCode(userId, code, expiresAt);
};

export const findPasswordResetCodeRepository = async (
  code: string,
  email: string,
): Promise<PasswordResetToken | null> => {
  return await authRepository.findPasswordResetCode(code, email);
};

export const deletePasswordResetCodeRepository = async (id: string): Promise<void> => {
  await authRepository.deletePasswordResetCode(id);
};

export const findEmailVerificationTokenRepository = async (
  email: string,
  code: string,
): Promise<EmailVerificationToken | null> => {
  return await authRepository.findEmailVerificationToken(email, code);
};

export const markUserVerifiedToken = async (userId: string): Promise<void> => {
  await authRepository.markUserVerified(userId);
};

export const deleteVerificationTokenRepository = async (id: string): Promise<void> => {
  await authRepository.deleteVerificationToken(id);
};

export const createEmailVerificationTokenRepository = async (
  userId: string,
  code: string,
  expiresAt: Date,
): Promise<EmailVerificationToken> => {
  return await authRepository.createEmailVerificationToken(userId, code, expiresAt);
};

export { PrismaAuthRepository, FirebaseAuthRepository };
