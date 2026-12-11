import { prisma } from '../../config/prisma.js';
import { ApiError } from '../../utils/apiError.js';
import {
  generateRandomToken,
  hashPassword,
  hashToken,
  verifyPassword,
} from '../../utils/password.js';
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from '../../utils/jwt.js';
import { writeAuditLog } from '../../utils/auditLogger.js';

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_MINUTES = 15;
const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export const authService = {
  async login(identifier: string, password: string, ipAddress?: string) {
    const normalized = identifier.trim().toLowerCase();
    const admin = await prisma.adminUser.findFirst({
      where: {
        OR: [{ email: normalized }, { mobile: identifier.trim() }],
      },
      include: { roles: true },
    });

    if (!admin || !admin.passwordHash) {
      throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid credentials');
    }

    if (admin.status === 'INACTIVE' || admin.status === 'INVITED') {
      throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid credentials');
    }

    if (admin.lockedUntil && admin.lockedUntil > new Date()) {
      throw new ApiError(
        423,
        'ACCOUNT_LOCKED',
        'Account temporarily locked due to failed login attempts. Try again later.'
      );
    }

    const valid = await verifyPassword(password, admin.passwordHash);
    if (!valid) {
      const nextAttempts = admin.failedLoginAttempts + 1;
      const shouldLock = nextAttempts >= MAX_FAILED_ATTEMPTS;

      await prisma.adminUser.update({
        where: { id: admin.id },
        data: {
          failedLoginAttempts: shouldLock ? 0 : nextAttempts,
          lockedUntil: shouldLock
            ? new Date(Date.now() + LOCK_MINUTES * 60 * 1000)
            : null,
        },
      });

      if (shouldLock) {
        await writeAuditLog({
          actorId: admin.id,
          action: 'ACCOUNT_LOCKED',
          targetType: 'AdminUser',
          targetId: admin.id,
          reason: 'Locked for 15 minutes after 5 failed login attempts',
          ipAddress,
        });
      }

      throw new ApiError(401, 'INVALID_CREDENTIALS', 'Invalid credentials');
    }

    await prisma.adminUser.update({
      where: { id: admin.id },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: new Date(),
      },
    });

    const roles = admin.roles.map((r) => r.role);
    const accessToken = signAccessToken({
      sub: admin.id,
      email: admin.email,
      roles,
    });

    const jti = generateRandomToken(16);
    const refreshToken = signRefreshToken({ sub: admin.id, jti });

    await prisma.refreshToken.create({
      data: {
        adminUserId: admin.id,
        tokenHash: hashToken(refreshToken),
        expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
      },
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        roles,
      },
    };
  },

  async refresh(refreshToken: string) {
    let payload: { sub: string; jti: string };
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw new ApiError(401, 'INVALID_TOKEN', 'Invalid or expired refresh token');
    }

    const tokenHash = hashToken(refreshToken);
    const stored = await prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { adminUser: { include: { roles: true } } },
    });

    if (
      !stored ||
      stored.revokedAt ||
      stored.expiresAt < new Date() ||
      stored.adminUserId !== payload.sub ||
      stored.adminUser.status !== 'ACTIVE'
    ) {
      throw new ApiError(401, 'INVALID_TOKEN', 'Invalid or expired refresh token');
    }

    // Rotate refresh token
    await prisma.refreshToken.update({
      where: { id: stored.id },
      data: { revokedAt: new Date() },
    });

    const roles = stored.adminUser.roles.map((r) => r.role);
    const accessToken = signAccessToken({
      sub: stored.adminUser.id,
      email: stored.adminUser.email,
      roles,
    });

    const nextRefreshToken = signRefreshToken({
      sub: stored.adminUser.id,
      jti: generateRandomToken(16),
    });

    await prisma.refreshToken.create({
      data: {
        adminUserId: stored.adminUser.id,
        tokenHash: hashToken(nextRefreshToken),
        expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
      },
    });

    return { accessToken, refreshToken: nextRefreshToken };
  },

  async logout(refreshToken: string) {
    const tokenHash = hashToken(refreshToken);
    await prisma.refreshToken.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  },

  async setupAccount(token: string, newPassword: string, ipAddress?: string) {
    const tokenHash = hashToken(token);
    const invitation = await prisma.invitationToken.findUnique({
      where: { tokenHash },
      include: { adminUser: true },
    });

    if (!invitation || invitation.usedAt || invitation.expiresAt < new Date()) {
      throw new ApiError(400, 'INVALID_TOKEN', 'Invitation token is invalid or expired');
    }

    const passwordHash = await hashPassword(newPassword);

    await prisma.$transaction([
      prisma.adminUser.update({
        where: { id: invitation.adminUserId },
        data: {
          passwordHash,
          status: 'ACTIVE',
          failedLoginAttempts: 0,
          lockedUntil: null,
        },
      }),
      prisma.invitationToken.update({
        where: { id: invitation.id },
        data: { usedAt: new Date() },
      }),
    ]);

    await writeAuditLog({
      actorId: invitation.adminUserId,
      action: 'ACCOUNT_ACTIVATED',
      targetType: 'AdminUser',
      targetId: invitation.adminUserId,
      reason: 'Completed account setup via invitation token',
      ipAddress,
    });
  },
};
