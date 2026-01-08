import { SignupInput } from '../../types/auth.types.js';

import {
  EmailVerificationToken,
  PasswordResetToken,
  User,
} from '@/prisma/generated/prisma/client.js';

export interface AuthRepository {
  createUser(data: SignupInput): Promise<User>;
  findUserByEmail(email: string): Promise<User | null>;
  updateUserPassword(userId: string, password: string): Promise<User>;
  createPasswordResetCode(
    userId: string,
    code: string,
    expiresAt: Date,
  ): Promise<PasswordResetToken>;
  findPasswordResetCode(code: string, email: string): Promise<PasswordResetToken | null>;
  deletePasswordResetCode(id: string): Promise<void>;
  findEmailVerificationToken(email: string, code: string): Promise<EmailVerificationToken | null>;
  markUserVerified(userId: string): Promise<void>;
  deleteVerificationToken(id: string): Promise<void>;
  createEmailVerificationToken(
    userId: string,
    code: string,
    expiresAt: Date,
  ): Promise<EmailVerificationToken>;
}
