import { useState, useCallback } from 'react';
import { mockIdentityLogin } from '@/features/auth/services/mockIdentityAuthService';
import type { AuthSession } from '@/features/auth/types/session';

interface AuthState {
  session: AuthSession | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * In-memory auth hook.
 *
 * Holds the current AuthSession in component state — not persisted.
 * Session is lost when the app is killed.
 *
 * TODO (Phase 3+):
 *   - Persist tokens to iOS Keychain via react-native-keychain
 *   - Restore session on app launch by reading Keychain on mount
 *   - Implement token refresh before expiry
 *   - Lift state into a React Context (AuthContext) so any screen can read the session
 */
export function useAuth() {
  const [state, setState] = useState<AuthState>({
    session: null,
    isLoading: false,
    error: null,
  });

  const login = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const session = await mockIdentityLogin();
      setState({ session, isLoading: false, error: null });
      return session;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed. Please try again.';
      setState(prev => ({ ...prev, isLoading: false, error: message }));
      return null;
    }
  }, []);

  return {
    session: state.session,
    isLoading: state.isLoading,
    error: state.error,
    login,
  };
}
