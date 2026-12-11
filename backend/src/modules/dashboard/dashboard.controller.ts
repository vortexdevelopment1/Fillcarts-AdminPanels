import { NextFunction, Request, Response } from 'express';
import { AdminRole } from '@prisma/client';
import { ALL_ROLES } from '../../config/roles.js';
import { ApiError } from '../../utils/apiError.js';
import { sendSuccess } from '../../utils/response.js';
import { dashboardService } from './dashboard.service.js';

export const dashboardController = {
  getByRole(req: Request, res: Response, next: NextFunction) {
    try {
      const roleParam = req.params.role as AdminRole;
      if (!ALL_ROLES.includes(roleParam)) {
        throw new ApiError(400, 'INVALID_ROLE', 'Unknown dashboard role');
      }

      const userRoles = req.user?.roles ?? [];
      const isSuperAdmin = userRoles.includes('super_admin');

      if (!isSuperAdmin && !userRoles.includes(roleParam)) {
        throw new ApiError(403, 'FORBIDDEN', 'You do not have access to this dashboard');
      }

      const cards = dashboardService.getStatsForRole(roleParam);
      sendSuccess(res, { role: roleParam, cards });
    } catch (err) {
      next(err);
    }
  },
};
