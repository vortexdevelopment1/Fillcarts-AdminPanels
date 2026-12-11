import { AdminRole, AdminStatus, Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { SUBORDINATE_ROLES } from '../../config/roles.js';
import { ApiError } from '../../utils/apiError.js';
import { generateRandomToken, hashToken } from '../../utils/password.js';
import { sendInvitationEmail } from '../../utils/mailer.js';
import { writeAuditLog } from '../../utils/auditLogger.js';

const INVITATION_TTL_MS = 48 * 60 * 60 * 1000;

function sanitizeAdmin(admin: {
  id: string;
  name: string;
  email: string;
  mobile: string;
  status: AdminStatus;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  roles: { role: AdminRole }[];
}) {
  return {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    mobile: admin.mobile,
    status: admin.status,
    roles: admin.roles.map((r) => r.role),
    lastLoginAt: admin.lastLoginAt,
    createdAt: admin.createdAt,
    updatedAt: admin.updatedAt,
  };
}

export const adminUsersService = {
  async list(query: {
    page: number;
    pageSize: number;
    search: string;
    role?: AdminRole;
    status?: AdminStatus;
    sortBy: 'name' | 'lastLoginAt' | 'status' | 'createdAt';
    sortDir: 'asc' | 'desc';
  }) {
    const where: Prisma.AdminUserWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.role ? { roles: { some: { role: query.role } } } : {}),
      ...(query.search
        ? {
            OR: [
              { name: { contains: query.search, mode: 'insensitive' } },
              { email: { contains: query.search, mode: 'insensitive' } },
              { mobile: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [total, items] = await Promise.all([
      prisma.adminUser.count({ where }),
      prisma.adminUser.findMany({
        where,
        include: { roles: true },
        orderBy: { [query.sortBy]: query.sortDir },
        skip: (query.page - 1) * query.pageSize,
        take: query.pageSize,
      }),
    ]);

    return {
      items: items.map(sanitizeAdmin),
      meta: {
        total,
        page: query.page,
        pageSize: query.pageSize,
        totalPages: Math.max(1, Math.ceil(total / query.pageSize)),
      },
    };
  },

  async roleSummary() {
    const summaries = await Promise.all(
      SUBORDINATE_ROLES.map(async (role) => {
        const [total, active, inactive] = await Promise.all([
          prisma.adminUser.count({ where: { roles: { some: { role } } } }),
          prisma.adminUser.count({
            where: { status: 'ACTIVE', roles: { some: { role } } },
          }),
          prisma.adminUser.count({
            where: { status: 'INACTIVE', roles: { some: { role } } },
          }),
        ]);
        return { role, total, active, inactive };
      })
    );
    return summaries;
  },

  async getById(id: string) {
    const admin = await prisma.adminUser.findUnique({
      where: { id },
      include: { roles: true },
    });
    if (!admin) throw new ApiError(404, 'NOT_FOUND', 'Admin user not found');
    return sanitizeAdmin(admin);
  },

  async create(
    data: { name: string; email: string; mobile: string; roles: AdminRole[] },
    actorId: string,
    ipAddress?: string
  ) {
    const email = data.email.toLowerCase();
    const existing = await prisma.adminUser.findFirst({
      where: { OR: [{ email }, { mobile: data.mobile }] },
    });
    if (existing) {
      throw new ApiError(409, 'CONFLICT', 'Email or mobile already registered');
    }

    const rawToken = generateRandomToken(32);
    const tokenHash = hashToken(rawToken);
    const uniqueRoles = Array.from(new Set(data.roles));

    const created = await prisma.adminUser.create({
      data: {
        name: data.name,
        email,
        mobile: data.mobile,
        status: 'INVITED',
        roles: {
          create: uniqueRoles.map((role) => ({ role })),
        },
        invitationTokens: {
          create: {
            tokenHash,
            expiresAt: new Date(Date.now() + INVITATION_TTL_MS),
          },
        },
      },
      include: { roles: true },
    });

    await sendInvitationEmail({ to: created.email, name: created.name, token: rawToken });

    await writeAuditLog({
      actorId,
      action: 'ADMIN_CREATED',
      targetType: 'AdminUser',
      targetId: created.id,
      reason: `Invited with roles: ${uniqueRoles.join(', ')}`,
      metadata: { roles: uniqueRoles },
      ipAddress,
    });

    return sanitizeAdmin(created);
  },

  async update(
    id: string,
    data: { name?: string; mobile?: string; roles?: AdminRole[] },
    actorId: string,
    ipAddress?: string
  ) {
    const existing = await prisma.adminUser.findUnique({
      where: { id },
      include: { roles: true },
    });
    if (!existing) throw new ApiError(404, 'NOT_FOUND', 'Admin user not found');

    if (data.mobile && data.mobile !== existing.mobile) {
      const conflict = await prisma.adminUser.findFirst({
        where: { mobile: data.mobile, NOT: { id } },
      });
      if (conflict) {
        throw new ApiError(409, 'CONFLICT', 'Mobile number already in use');
      }
    }

    const updated = await prisma.$transaction(async (tx) => {
      if (data.roles) {
        const uniqueRoles = Array.from(new Set(data.roles));
        await tx.adminUserRole.deleteMany({ where: { adminUserId: id } });
        await tx.adminUserRole.createMany({
          data: uniqueRoles.map((role) => ({ adminUserId: id, role })),
        });
      }

      return tx.adminUser.update({
        where: { id },
        data: {
          ...(data.name ? { name: data.name } : {}),
          ...(data.mobile ? { mobile: data.mobile } : {}),
        },
        include: { roles: true },
      });
    });

    await writeAuditLog({
      actorId,
      action: data.roles ? 'ROLE_CHANGED' : 'ADMIN_UPDATED',
      targetType: 'AdminUser',
      targetId: id,
      metadata: {
        updatedFields: Object.keys(data),
        roles: updated.roles.map((r) => r.role),
      },
      ipAddress,
    });

    return sanitizeAdmin(updated);
  },

  async resetPassword(id: string, reason: string, actorId: string, ipAddress?: string) {
    const admin = await prisma.adminUser.findUnique({ where: { id } });
    if (!admin) throw new ApiError(404, 'NOT_FOUND', 'Admin user not found');

    const rawToken = generateRandomToken(32);
    const tokenHash = hashToken(rawToken);

    await prisma.$transaction([
      prisma.refreshToken.updateMany({
        where: { adminUserId: id, revokedAt: null },
        data: { revokedAt: new Date() },
      }),
      prisma.invitationToken.create({
        data: {
          adminUserId: id,
          tokenHash,
          expiresAt: new Date(Date.now() + INVITATION_TTL_MS),
        },
      }),
    ]);

    await sendInvitationEmail({
      to: admin.email,
      name: admin.name,
      token: rawToken,
      isReset: true,
    });

    await writeAuditLog({
      actorId,
      action: 'PASSWORD_RESET',
      targetType: 'AdminUser',
      targetId: id,
      reason,
      ipAddress,
    });
  },

  async deactivate(id: string, reason: string, actorId: string, ipAddress?: string) {
    if (id === actorId) {
      throw new ApiError(400, 'SELF_DEACTIVATION_FORBIDDEN', 'You cannot deactivate yourself');
    }

    const target = await prisma.adminUser.findUnique({
      where: { id },
      include: { roles: true },
    });
    if (!target) throw new ApiError(404, 'NOT_FOUND', 'Admin user not found');

    const isTargetSuperAdmin = target.roles.some((r) => r.role === 'super_admin');
    if (isTargetSuperAdmin) {
      const activeSuperCount = await prisma.adminUser.count({
        where: {
          status: 'ACTIVE',
          roles: { some: { role: 'super_admin' } },
        },
      });
      if (activeSuperCount <= 1) {
        throw new ApiError(
          400,
          'LAST_SUPER_ADMIN',
          'Cannot deactivate the last remaining active Super Admin'
        );
      }
    }

    const updated = await prisma.$transaction(async (tx) => {
      await tx.refreshToken.updateMany({
        where: { adminUserId: id, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      return tx.adminUser.update({
        where: { id },
        data: { status: 'INACTIVE' },
        include: { roles: true },
      });
    });

    await writeAuditLog({
      actorId,
      action: 'ADMIN_DEACTIVATED',
      targetType: 'AdminUser',
      targetId: id,
      reason,
      ipAddress,
    });

    return sanitizeAdmin(updated);
  },

  async reactivate(id: string, reason: string, actorId: string, ipAddress?: string) {
    const target = await prisma.adminUser.findUnique({ where: { id } });
    if (!target) throw new ApiError(404, 'NOT_FOUND', 'Admin user not found');

    const updated = await prisma.adminUser.update({
      where: { id },
      data: { status: 'ACTIVE', failedLoginAttempts: 0, lockedUntil: null },
      include: { roles: true },
    });

    await writeAuditLog({
      actorId,
      action: 'ADMIN_REACTIVATED',
      targetType: 'AdminUser',
      targetId: id,
      reason,
      ipAddress,
    });

    return sanitizeAdmin(updated);
  },
};
