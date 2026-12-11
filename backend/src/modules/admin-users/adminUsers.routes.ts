import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { authorize } from '../../middleware/authorize.js';
import { validate } from '../../middleware/validate.js';
import { adminUsersController } from './adminUsers.controller.js';
import {
  createAdminSchema,
  listAdminUsersQuerySchema,
  reasonSchema,
  updateAdminSchema,
} from './adminUsers.schema.js';

const router = Router();

router.use(authenticate, authorize('super_admin'));

router.get('/', validate(listAdminUsersQuerySchema, 'query'), adminUsersController.list);
router.get('/role-summary', adminUsersController.roleSummary);
router.get('/:id', adminUsersController.getById);
router.post('/', validate(createAdminSchema), adminUsersController.create);
router.patch('/:id', validate(updateAdminSchema), adminUsersController.update);
router.post('/:id/reset-password', validate(reasonSchema), adminUsersController.resetPassword);
router.post('/:id/deactivate', validate(reasonSchema), adminUsersController.deactivate);
router.post('/:id/reactivate', validate(reasonSchema), adminUsersController.reactivate);

export default router;
