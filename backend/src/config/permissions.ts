import { AdminRole } from '@prisma/client';

export const ROLE_PERMISSIONS: Record<AdminRole, string[]> = {
  super_admin: [
    'dashboard:all',
    'admin-users:read',
    'admin-users:write',
    'audit-logs:read',
  ],
  operations_admin: ['dashboard:operations_admin'],
  finance_admin: ['dashboard:finance_admin'],
  support_admin: ['dashboard:support_admin'],
  marketing_admin: ['dashboard:marketing_admin'],
};
