import { z } from 'zod';
import { AdminRole, AdminStatus } from '@prisma/client';

const roleEnum = z.nativeEnum(AdminRole);
const statusEnum = z.nativeEnum(AdminStatus);

export const listAdminUsersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().optional().default(''),
  role: roleEnum.optional(),
  status: statusEnum.optional(),
  sortBy: z.enum(['name', 'lastLoginAt', 'status', 'createdAt']).default('name'),
  sortDir: z.enum(['asc', 'desc']).default('asc'),
});

export const createAdminSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  mobile: z.string().trim().min(6).max(20),
  roles: z.array(roleEnum).min(1, 'At least one role is required'),
});

export const updateAdminSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  mobile: z.string().trim().min(6).max(20).optional(),
  roles: z.array(roleEnum).min(1).optional(),
});

export const reasonSchema = z.object({
  reason: z.string().trim().min(3, 'Reason must be at least 3 characters').max(500),
});
