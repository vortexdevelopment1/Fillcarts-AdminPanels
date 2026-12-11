import { NextFunction, Request, Response } from 'express';
import { adminUsersService } from './adminUsers.service.js';
import { sendSuccess } from '../../utils/response.js';

export const adminUsersController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await adminUsersService.list(req.query as never);
      sendSuccess(res, result.items, 200, result.meta);
    } catch (err) {
      next(err);
    }
  },

  async roleSummary(_req: Request, res: Response, next: NextFunction) {
    try {
      const summaries = await adminUsersService.roleSummary();
      sendSuccess(res, summaries);
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const admin = await adminUsersService.getById(req.params.id as string);
      sendSuccess(res, admin);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const created = await adminUsersService.create(
        req.body,
        req.user!.id,
        req.ip
      );
      sendSuccess(res, created, 201);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await adminUsersService.update(
        req.params.id as string,
        req.body,
        req.user!.id,
        req.ip
      );
      sendSuccess(res, updated);
    } catch (err) {
      next(err);
    }
  },

  async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      await adminUsersService.resetPassword(
        req.params.id as string,
        req.body.reason,
        req.user!.id,
        req.ip
      );
      sendSuccess(res, { resetInitiated: true });
    } catch (err) {
      next(err);
    }
  },

  async deactivate(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await adminUsersService.deactivate(
        req.params.id as string,
        req.body.reason,
        req.user!.id,
        req.ip
      );
      sendSuccess(res, updated);
    } catch (err) {
      next(err);
    }
  },

  async reactivate(req: Request, res: Response, next: NextFunction) {
    try {
      const updated = await adminUsersService.reactivate(
        req.params.id as string,
        req.body.reason,
        req.user!.id,
        req.ip
      );
      sendSuccess(res, updated);
    } catch (err) {
      next(err);
    }
  },
};
