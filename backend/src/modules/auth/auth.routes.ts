import { Router } from 'express';
import { authController } from './auth.controller.js';
import { validate } from '../../middleware/validate.js';
import { authenticate } from '../../middleware/authenticate.js';
import { loginRateLimiter } from '../../middleware/rateLimiter.js';
import { loginSchema, refreshSchema, setupAccountSchema } from './auth.schema.js';

const router = Router();

router.post('/login', loginRateLimiter, validate(loginSchema), authController.login);
router.post('/refresh', validate(refreshSchema), authController.refresh);
router.post('/logout', validate(refreshSchema), authController.logout);
router.post('/setup-account', validate(setupAccountSchema), authController.setupAccount);
router.get('/me', authenticate, authController.me);

export default router;
