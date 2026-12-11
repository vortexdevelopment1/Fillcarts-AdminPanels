import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { authorize } from '../../middleware/authorize.js';
import { validate } from '../../middleware/validate.js';
import { auditLogsController, auditLogsQuerySchema } from './auditLogs.controller.js';

const router = Router();

router.use(authenticate, authorize('super_admin'));
router.get('/', validate(auditLogsQuerySchema, 'query'), auditLogsController.list);

export default router;
