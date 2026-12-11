import { create } from 'zustand';
import { Role, User } from '../../types';
import { authService, LoginCredentials } from '../../services/authService';
import { ALL_ROLES, ROLE_DASHBOARD_PATHS } from '../../config/permissions';

// Mock only. With the real backend, keep the access token in memory and the refresh token in an httpOnly cookie, and restore the session via GET /admin/auth/me.
const SESSION_KEY = 'fillcarts_admin_session';

interface StoredSession {
  user: User;
  activeRole: Role;
  token: string;
}

function saveSession(session: StoredSession, rememberMe: boolean): void {
  try {
    const serialized = JSON.stringify(session);
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
    if (rememberMe) {
      localStorage.setItem(SESSION_KEY, serialized);
    } else {
      sessionStorage.setItem(SESSION_KEY, serialized);
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function readSession(): StoredSession | null {
  try {
    const raw =
      sessionStorage.getItem(SESSION_KEY) ?? localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredSession>;
    if (
      !parsed ||
      !parsed.user ||
      !parsed.activeRole ||
      !parsed.token ||
      !ALL_ROLES.includes(parsed.activeRole) ||
      !Array.isArray(parsed.user.roles) ||
      !parsed.user.roles.includes(parsed.activeRole)
    ) {
      return null;
    }
    return parsed as StoredSession;
  } catch {
    return null;
  }
}

function clearSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

interface AuthState {
  user: User | null;
  activeRole: Role | null;
  token: string | null;
  isAuthenticated: boolean;
  bootstrapping: boolean;
  loading: boolean;
  error: string | null;
  bootstrap: () => void;
  login: (credentials: LoginCredentials) => Promise<string>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  activeRole: null,
  token: null,
  isAuthenticated: false,
  bootstrapping: true,
  loading: false,
  error: null,

  bootstrap: () => {
    const stored = readSession();
    if (stored) {
      set({
        user: stored.user,
        activeRole: stored.activeRole,
        token: stored.token,
        isAuthenticated: true,
        bootstrapping: false,
      });
    } else {
      clearSession();
      set({ bootstrapping: false });
    }
  },

  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const { user, token } = await authService.login(credentials);
      saveSession(
        { user, activeRole: credentials.expectedRole, token },
        Boolean(credentials.rememberMe)
      );
      set({
        user,
        activeRole: credentials.expectedRole,
        token,
        isAuthenticated: true,
        loading: false,
        error: null,
      });
      return ROLE_DASHBOARD_PATHS[credentials.expectedRole];
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed.';
      set({ loading: false, error: message });
      throw err;
    }
  },

  logout: async () => {
    await authService.logout();
    clearSession();
    set({
      user: null,
      activeRole: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  clearError: () => set({ error: null }),
}));
