import { NextFunction, Request, Response } from 'express';
import { authService } from './auth.service.js';
import { sendSuccess } from '../../utils/response.js';

export const authController = {
  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { identifier, password } = req.body;
      const result = await authService.login(identifier, password, req.ip);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  },

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;
      const result = await authService.refresh(refreshToken);
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  },

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;
      await authService.logout(refreshToken);
      sendSuccess(res, { loggedOut: true });
    } catch (err) {
      next(err);
    }
  },

  async setupAccount(req: Request, res: Response, next: NextFunction) {
    try {
      const { token, password } = req.body;
      await authService.setupAccount(token, password, req.ip);
      sendSuccess(res, { activated: true });
    } catch (err) {
      next(err);
    }
  },

  async me(req: Request, res: Response) {
    sendSuccess(res, req.user);
  },
};
