/**
 * Auth Utility (Client-Side)
 * Manages JWT token and user session in localStorage
 */

const TOKEN_KEY = 'school_auth_token';
const USER_KEY = 'school_auth_user';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  gender?: string;
  contactNumber?: string;
}

// ── Token Management ──────────────────────────────────────────────────────────

/** Save JWT token to localStorage */
export const saveToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

/** Retrieve JWT token from localStorage */
export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

/** Remove JWT token (logout) */
export const removeToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

// ── User Session Management ───────────────────────────────────────────────────

/** Save user info to localStorage */
export const saveUser = (user: User): void => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

/** Retrieve user info from localStorage */
export const getUser = (): User | null => {
  const userStr = localStorage.getItem(USER_KEY);
  return userStr ? (JSON.parse(userStr) as User) : null;
};

// ── Auth State ────────────────────────────────────────────────────────────────

/** Check whether the user is currently authenticated */
export const isAuthenticated = (): boolean => {
  return !!getToken();
};