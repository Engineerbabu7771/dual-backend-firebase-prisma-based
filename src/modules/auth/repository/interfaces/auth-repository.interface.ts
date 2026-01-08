import { SignupInput } from '../../types/auth.types.js';
import {
  RepositoryUser,
  RepositoryEmailVerificationToken,
  RepositoryPasswordResetToken,
} from '../types/repository.types.js';

export interface AuthRepository {
  createUser(data: SignupInput): Promise<RepositoryUser>;
  findUserByEmail(email: string): Promise<RepositoryUser | null>;
  updateUserPassword(userId: string, password: string): Promise<RepositoryUser>;
  createPasswordResetCode(
    userId: string,
    code: string,
    expiresAt: Date,
  ): Promise<RepositoryPasswordResetToken>;
  findPasswordResetCode(
    code: string,
    email: string,
  ): Promise<RepositoryPasswordResetToken | null>;
  deletePasswordResetCode(id: string): Promise<void>;
  findEmailVerificationToken(
    email: string,
    code: string,
  ): Promise<RepositoryEmailVerificationToken | null>;
  markUserVerified(userId: string): Promise<void>;
  deleteVerificationToken(id: string): Promise<void>;
  createEmailVerificationToken(
    userId: string,
    code: string,
    expiresAt: Date,
  ): Promise<RepositoryEmailVerificationToken>;
}

// Re-export repository types for convenience
export {
  RepositoryUser,
  RepositoryEmailVerificationToken,
  RepositoryPasswordResetToken,
} from '../types/repository.types.js';
