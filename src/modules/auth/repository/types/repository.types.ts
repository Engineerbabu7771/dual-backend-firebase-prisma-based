/**
 * Database-agnostic User type that works with both Prisma and Firebase
 */
export interface RepositoryUser {
  id: string;
  email: string;
  password: string | null; // Can be null for Firebase users (passwordless auth)
  name: string | null;
  role: string; // 'USER' or 'ADMIN' - kept as string for Firebase compatibility
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Database-agnostic Email Verification Token type
 */
export interface RepositoryEmailVerificationToken {
  id: string;
  userId: string;
  code: string;
  expiresAt: Date;
  createdAt: Date;
}

/**
 * Database-agnostic Password Reset Token type
 */
export interface RepositoryPasswordResetToken {
  id: string;
  userId: string;
  code: string;
  expiresAt: Date;
  createdAt: Date;
}

/**
 * Type mapping for database-agnostic types
 */
export interface RepositoryTypes {
  User: RepositoryUser;
  EmailVerificationToken: RepositoryEmailVerificationToken;
  PasswordResetToken: RepositoryPasswordResetToken;
}
