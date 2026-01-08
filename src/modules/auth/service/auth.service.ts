import { addMinutes } from 'date-fns';

import { authRepository } from '../repository/auth.repository.js';
import { AuthResponse, SigninInput, SignupInput } from '../types/auth.types.js';
import { sendResetPasswordEmailUtil, sendVerificationEmailUtil } from '../utils/auth.utils.js';

import { toPublicUser } from '@/src/shared/mappers/user.mapper.js';
import { AppError } from '@/src/shared/utils/app-error.js';
import { comparePassword, hashPassword } from '@/src/shared/utils/hash.js';
import { generateToken } from '@/src/shared/utils/jwt.js';

export const signupService = async (data: SignupInput): Promise<AuthResponse> => {
  const existingUser = await authRepository.findUserByEmail(data.email);
  if (existingUser) throw new AppError('Email already registered', 409);

  const hashed = await hashPassword(data.password);
  const user = await authRepository.createUser({ ...data, password: hashed });
  const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = addMinutes(new Date(), 10);

  await authRepository.createEmailVerificationToken(user.id, verificationCode, expiresAt);
  await sendVerificationEmailUtil(user.email, verificationCode);
  return { user: toPublicUser(user) };
};

export const signinService = async (data: SigninInput): Promise<AuthResponse> => {
  const user = await authRepository.findUserByEmail(data.email);
  if (!user) throw new AppError('Invalid credentials', 401);

  const isValid = await comparePassword(data.password, user.password ?? '');
  if (!isValid) throw new AppError('Invalid credentials', 401);

  const token = generateToken({ id: user.id, email: user.email });

  return {
    user: toPublicUser(user),
    token,
  };
};

export const verifyEmailService = async (token: string, email: string): Promise<void> => {
  const record = await authRepository.findEmailVerificationToken(email, token);

  if (!record) {
    throw new AppError('Invalid verification code', 400);
  }

  if (record.expiresAt < new Date()) {
    throw new AppError('Verification code has expired', 400);
  }

  await authRepository.markUserVerified(record.userId);
  await authRepository.deleteVerificationToken(record.id);
};

export const forgotPasswordService = async (email: string): Promise<void> => {
  const user = await authRepository.findUserByEmail(email);
  if (!user) throw new AppError('User with this email does not exist', 404);

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = addMinutes(new Date(), 10);

  await authRepository.createPasswordResetCode(user.id, code, expiresAt);
  await sendResetPasswordEmailUtil(user.email, code);
};

export const resetPasswordService = async (
  code: string,
  newPassword: string,
  email: string,
): Promise<void> => {
  const record = await authRepository.findPasswordResetCode(code, email);
  if (!record) throw new AppError('Invalid code', 400);
  if (record.expiresAt < new Date()) throw new AppError('Code expired', 400);

  const hashedPassword = await hashPassword(newPassword);
  await authRepository.updateUserPassword(record.userId, hashedPassword);

  await authRepository.deletePasswordResetCode(record.id);
};
