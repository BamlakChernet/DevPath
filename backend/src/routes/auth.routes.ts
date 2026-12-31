import { Router } from 'express';
import * as AuthController from '../controllers/auth.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { authRateLimiter } from '../middleware/rateLimit.middleware';
import {
  loginSchema,
  registerSchema,
  updateProfileSchema,
  validate,
} from '../middleware/validate.middleware';

const router = Router();

// Public auth routes (rate-limited)
router.post('/register', authRateLimiter, validate(registerSchema), AuthController.register);
router.post('/login', authRateLimiter, validate(loginSchema), AuthController.login);

// Protected profile routes
router.get('/me', requireAuth, AuthController.getMe);
router.patch('/me', requireAuth, validate(updateProfileSchema), AuthController.updateMe);

export default router;
