/**
 * Mock Identity Auth Service — Development Only
 *
 * Simulates the OAuth2/OIDC authorization code flow that would normally:
 *   1. Open ASWebAuthenticationSession (iOS) via react-native-app-auth
 *   2. Redirect user to identity.yoursite.com/login
 *   3. Receive authorization code via deep link (rncrash://auth/callback?code=xxx)
 *   4. Exchange code for tokens at /oauth/token
 *   5. Fetch user profile from /userinfo or decode the ID token
 *
 * TODO (Real OAuth/OIDC — Phase 3+):
 *   - Install: react-native-app-auth
 *   - Configure: issuer, clientId, redirectUrl, scopes in src/config/env/
 *   - Replace mockIdentityLogin() with:
 *       import { authorize } from 'react-native-app-auth';
 *       const result = await authorize(oidcConfig);
 *   - Configure deep link scheme in ios/RNCrash/Info.plist (CFBundleURLSchemes)
 *   - Handle token refresh with react-native-app-auth refresh()
 *   - Store tokens in iOS Keychain via react-native-keychain
 */

import type { AuthSession } from '@/features/auth/types/session';

/** Simulated network delay in ms. */
const MOCK_DELAY_MS = 1200;

/** Fixed mock session returned for all dev logins. */
const MOCK_SESSION: AuthSession = {
  tokens: {
    accessToken: 'mock-access-token',
    refreshToken: 'mock-refresh-token',
    expiresAt: Date.now() + 60 * 60 * 1000, // 1 hour from now
  },
  user: {
    id: 'dev-user-001',
    name: 'Cruz Lee',
    email: 'dev@example.com',
  },
};

/**
 * Simulates the full identity login flow with an artificial delay.
 * Returns a mock AuthSession on success.
 * Throws an error to allow callers to handle the failure path.
 */
export async function mockIdentityLogin(): Promise<AuthSession> {
  await new Promise<void>(resolve => setTimeout(resolve, MOCK_DELAY_MS));

  // Uncomment to test the error state:
  // throw new Error('Mock identity provider unavailable');

  return MOCK_SESSION;
}
