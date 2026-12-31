import { Router } from 'express';
import * as ProgressController from '../controllers/progress.controller';
import { requireAuth } from '../middleware/auth.middleware';
import {
  updateCourseProgressSchema,
  updateDSAProgressSchema,
  updateSkillProgressSchema,
  validate,
} from '../middleware/validate.middleware';

const router = Router();

// All progress routes require authentication — students can only read/write their own rows.
router.use(requireAuth);

router.get('/', ProgressController.getProgressSummary);

router.get('/courses', ProgressController.getCourseProgress);
router.patch('/courses/:slug', validate(updateCourseProgressSchema), ProgressController.updateCourseProgress);
router.delete('/courses/:slug', ProgressController.resetCourseProgress);

router.get('/skills', ProgressController.getSkillProgress);
router.patch('/skills/:slug', validate(updateSkillProgressSchema), ProgressController.updateSkillProgress);
router.delete('/skills/:slug', ProgressController.resetSkillProgress);

router.get('/dsa', ProgressController.getDSAProgress);
router.patch('/dsa/:slug', validate(updateDSAProgressSchema), ProgressController.updateDSAProgress);
router.delete('/dsa/:slug', ProgressController.resetDSAProgress);

export default router;
