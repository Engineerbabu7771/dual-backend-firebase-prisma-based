
import { FirebaseAuthRepository } from './implementation/firebase-auth.repository.js';
import { PrismaAuthRepository } from './implementation/prisma-auth.repository.js';
import { AuthRepository } from './interfaces/auth-repository.interface.js';

import { env } from '@/src/config/env.config.js';

// Export the appropriate repository based on DB_WAY environment variable
export const authRepository: AuthRepository = 
  env.DB_WAY === 'firebase' 
    ? new FirebaseAuthRepository() 
    : new PrismaAuthRepository();

// Export the implementation classes for direct use
export { PrismaAuthRepository, FirebaseAuthRepository };

// Export types for external use
export type {
  AuthRepository,
  RepositoryUser,
  RepositoryEmailVerificationToken,
  RepositoryPasswordResetToken,
} from './interfaces/auth-repository.interface.js';

// Utility function to get the current repository instance
export function getAuthRepository(): AuthRepository {
  return authRepository;
}
