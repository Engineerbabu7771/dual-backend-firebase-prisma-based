import type { User } from '@/prisma/generated/prisma/client.js';
import type { RepositoryUser } from '@/src/modules/auth/repository/types/repository.types.js';
import { PublicUser } from '@/src/modules/auth/types/auth.types.js';

export const toPublicUser = (user: User | RepositoryUser): PublicUser => {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
  };
};
