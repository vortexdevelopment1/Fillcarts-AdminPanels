import { NextFunction, Request, Response } from 'express';
import { AdminRole } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { ApiError } from '../utils/apiError.js';
import { verifyAccessToken } from '../utils/jwt.js';

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  roles: AdminRole[];
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export async function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      throw new ApiError(401, 'UNAUTHORIZED', 'Missing or invalid authorization header');
    }

    const token = header.slice(7);
    const payload = verifyAccessToken(token);

    // Re-read user & roles from DB on every request; never trust token roles blindly.
    const admin = await prisma.adminUser.findUnique({
      where: { id: payload.sub },
      include: { roles: true },
    });

    if (!admin || admin.status !== 'ACTIVE') {
      throw new ApiError(401, 'UNAUTHORIZED', 'Account is inactive or no longer exists');
    }

    req.user = {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      roles: admin.roles.map((r) => r.role),
    };

    next();
  } catch (err) {
    if (err instanceof ApiError) {
      next(err);
      return;
    }
    next(new ApiError(401, 'UNAUTHORIZED', 'Invalid or expired access token'));
  }
}
