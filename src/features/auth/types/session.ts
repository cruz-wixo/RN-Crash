/** Authenticated user profile returned by the identity provider. */
export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

/** Access and refresh tokens returned after a successful auth exchange. */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  /** Unix timestamp (ms) when the access token expires. */
  expiresAt: number;
}

/** Full auth session combining tokens and the resolved user profile. */
export interface AuthSession {
  tokens: AuthTokens;
  user: AuthUser;
}
