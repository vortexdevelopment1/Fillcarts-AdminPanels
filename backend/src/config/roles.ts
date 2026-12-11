import { AdminRole } from '@prisma/client';

export const ALL_ROLES: AdminRole[] = [
  'super_admin',
  'operations_admin',
  'finance_admin',
  'support_admin',
  'marketing_admin',
];

export const SUBORDINATE_ROLES: Exclude<AdminRole, 'super_admin'>[] = [
  'operations_admin',
  'finance_admin',
  'support_admin',
  'marketing_admin',
];

export function hasAnyRole(userRoles: AdminRole[], allowedRoles: AdminRole[]): boolean {
  return userRoles.some((role) => allowedRoles.includes(role));
}
