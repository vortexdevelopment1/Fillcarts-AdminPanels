import { NextFunction, Request, Response } from 'express';
import { AdminRole } from '@prisma/client';
import { hasAnyRole } from '../config/roles.js';
import { ApiError } from '../utils/apiError.js';

export function authorize(...allowedRoles: AdminRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new ApiError(401, 'UNAUTHORIZED', 'Authentication required'));
      return;
    }

    if (!hasAnyRole(req.user.roles, allowedRoles)) {
      next(new ApiError(403, 'FORBIDDEN', 'Insufficient role permissions'));
      return;
    }

    next();
  };
}
