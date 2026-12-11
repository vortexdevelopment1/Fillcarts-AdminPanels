import { Role, User } from '../types';
import { ApiError, mockDelay } from './apiClient';

const MOCK_USERS: User[] = [
  {
    id: 'usr-2',
    name: 'Priya Nair',
    email: 'priya.nair@fillcarts.com',
    mobile: '+1 555-0101',
    roles: ['operations_admin'],
    status: 'active',
    lastLogin: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    createdAt: '2025-02-14T11:30:00Z',
  },
  {
    id: 'usr-4',
    name: 'Elena Rostova',
    email: 'elena.rostova@fillcarts.com',
    mobile: '+1 555-0103',
    roles: ['finance_admin'],
    status: 'active',
    lastLogin: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    createdAt: '2025-03-19T14:15:00Z',
  },
  {
    id: 'usr-5',
    name: 'Neha Kapoor',
    email: 'neha.kapoor@fillcarts.com',
    mobile: '+1 555-0104',
    roles: ['support_admin'],
    status: 'active',
    lastLogin: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    createdAt: '2025-04-02T10:00:00Z',
  },
  {
    id: 'usr-6',
    name: 'Marcus Chen',
    email: 'marcus.chen@fillcarts.com',
    mobile: '+1 555-0105',
    roles: ['marketing_admin'],
    status: 'active',
    lastLogin: new Date(Date.now() - 1000 * 60 * 210).toISOString(),
    createdAt: '2025-04-12T16:40:00Z',
  },
];

export const DEMO_ACCOUNTS_BY_ROLE: Record<Role, { label: string; email: string }> = {
  operations_admin: { label: 'Operations Demo', email: 'priya.nair@fillcarts.com' },
  finance_admin: { label: 'Finance Demo', email: 'elena.rostova@fillcarts.com' },
  support_admin: { label: 'Support Demo', email: 'neha.kapoor@fillcarts.com' },
  marketing_admin: { label: 'Marketing Demo', email: 'marcus.chen@fillcarts.com' },
};

// Mock only. With the real backend, keep the access token in memory and the refresh token in an httpOnly cookie, and restore the session via GET /admin/auth/me.
export interface LoginCredentials {
  identifier: string;
  password: string;
  expectedRole: Role;
  rememberMe?: boolean;
}

export interface LoginResult {
  user: User;
  token: string;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResult> {
    const { identifier, password, expectedRole } = credentials;
    if (!identifier.trim() || !password.trim()) {
      throw new ApiError('Email/mobile and password are required.', 400);
    }

    const q = identifier.trim().toLowerCase();
    const user = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === q || u.mobile.toLowerCase() === q
    );

    if (!user || password.length < 4) {
      throw new ApiError('Invalid credentials.', 401);
    }

    if (user.status !== 'active') {
      throw new ApiError('This admin account is inactive.', 403);
    }

    if (!user.roles.includes(expectedRole)) {
      throw new ApiError("You don't have access to this portal.", 403);
    }

    return mockDelay({ user, token: `mock-jwt-${user.id}-${Date.now()}` }, 350);
  },

  async logout(): Promise<void> {
    await mockDelay(undefined, 100);
  },
};
