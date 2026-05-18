import type { AuthUser } from '@/features/auth/types/session';

export type RootStackParamList = {
  Login: undefined;
  Home: { user: AuthUser };
};
