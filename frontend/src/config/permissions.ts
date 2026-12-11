import { Role } from '../types';

export const ROLE_LABELS: Record<Role, string> = {
  operations_admin: 'Operations Admin',
  finance_admin: 'Finance Admin',
  support_admin: 'Customer Support Admin',
  marketing_admin: 'Marketing Admin',
};

export const ROLE_DASHBOARD_PATHS: Record<Role, string> = {
  operations_admin: '/admin/operations',
  finance_admin: '/admin/finance',
  support_admin: '/admin/support',
  marketing_admin: '/admin/marketing',
};

export const ALL_ROLES: Role[] = [
  'operations_admin',
  'finance_admin',
  'support_admin',
  'marketing_admin',
];

export function getDefaultDashboardForRoles(roles: Role[]): string {
  if (roles.length > 0) return ROLE_DASHBOARD_PATHS[roles[0]];
  return '/';
}

export function hasAnyRole(userRoles: Role[], allowedRoles: Role[]): boolean {
  return userRoles.some((role) => allowedRoles.includes(role));
}
