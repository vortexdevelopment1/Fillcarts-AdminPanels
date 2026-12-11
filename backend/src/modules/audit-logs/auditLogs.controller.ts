import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { auditLogsService } from './auditLogs.service.js';
import { sendSuccess } from '../../utils/response.js';

export const auditLogsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  actorId: z.string().optional(),
  action: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
});

export const auditLogsController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await auditLogsService.list(req.query as never);
      sendSuccess(res, result.items, 200, result.meta);
    } catch (err) {
      next(err);
    }
  },
};
