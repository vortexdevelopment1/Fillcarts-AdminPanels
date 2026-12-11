import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { dashboardController } from './dashboard.controller.js';

const router = Router();

router.use(authenticate);
router.get('/:role', dashboardController.getByRole);

export default router;
