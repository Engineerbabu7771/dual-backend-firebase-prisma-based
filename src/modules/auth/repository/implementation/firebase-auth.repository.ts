import { SignupInput } from '../../types/auth.types.js';
import { AuthRepository } from '../interfaces/auth-repository.interface.js';

import {
  EmailVerificationToken,
  PasswordResetToken,
  User,
} from '@/prisma/generated/prisma/client.js';

export class FirebaseAuthRepository implements AuthRepository {
  createUser(_data: SignupInput): Promise<User> {
    throw new Error('Firebase implementation not yet implemented');
  }

  findUserByEmail(_email: string): Promise<User | null> {
    throw new Error('Firebase implementation not yet implemented');
  }

  updateUserPassword(_userId: string, _password: string): Promise<User> {
    throw new Error('Firebase implementation not yet implemented');
  }

  createPasswordResetCode(
    _userId: string,
    _code: string,
    _expiresAt: Date,
  ): Promise<PasswordResetToken> {
    throw new Error('Firebase implementation not yet implemented');
  }

  findPasswordResetCode(
    _code: string,
    _email: string,
  ): Promise<PasswordResetToken | null> {
    throw new Error('Firebase implementation not yet implemented');
  }

  deletePasswordResetCode(_id: string): Promise<void> {
    throw new Error('Firebase implementation not yet implemented');
  }

  findEmailVerificationToken(
    _email: string,
    _code: string,
  ): Promise<EmailVerificationToken | null> {
    throw new Error('Firebase implementation not yet implemented');
  }

  markUserVerified(_userId: string): Promise<void> {
    throw new Error('Firebase implementation not yet implemented');
  }

  deleteVerificationToken(_id: string): Promise<void> {
    throw new Error('Firebase implementation not yet implemented');
  }

  createEmailVerificationToken(
    _userId: string,
    _code: string,
    _expiresAt: Date,
  ): Promise<EmailVerificationToken> {
    throw new Error('Firebase implementation not yet implemented');
  }
}