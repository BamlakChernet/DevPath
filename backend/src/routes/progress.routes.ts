import { Router } from 'express';
import * as ProgressController from '../controllers/progress.controller';

const router = Router();

router.get('/', ProgressController.getProgressSummary);
router.get('/courses', ProgressController.getCourseProgress);
router.patch('/courses/:slug', ProgressController.updateCourseProgress);
router.patch('/skills/:slug', ProgressController.updateSkillProgress);
router.get('/dsa', ProgressController.getDSAProgress);
router.patch('/dsa/:slug', ProgressController.updateDSAProgress);

export default router;
