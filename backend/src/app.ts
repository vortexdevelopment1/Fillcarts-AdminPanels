import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { apiRateLimiter } from './middleware/rateLimiter.js';
import { errorHandler } from './middleware/errorHandler.js';
import authRoutes from './modules/auth/auth.routes.js';
import adminUsersRoutes from './modules/admin-users/adminUsers.routes.js';
import auditLogsRoutes from './modules/audit-logs/auditLogs.routes.js';
import dashboardRoutes from './modules/dashboard/dashboard.routes.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.FRONTEND_ORIGIN,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(apiRateLimiter);

  app.get('/health', (_req, res) => {
    res.json({ success: true, data: { status: 'ok' } });
  });

  app.use('/admin/auth', authRoutes);
  app.use('/admin/users', adminUsersRoutes);
  app.use('/admin/audit-logs', auditLogsRoutes);
  app.use('/admin/dashboard', dashboardRoutes);

  app.use(errorHandler);

  return app;
}
