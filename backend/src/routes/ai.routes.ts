import { Router } from 'express';
import * as AIController from '../controllers/ai.controller';
import { requireAuth } from '../middleware/auth.middleware';
import { roadmapInputSchema, validate } from '../middleware/validate.middleware';

const router = Router();

// AI roadmap generation is planned but not yet backed by a live provider.
// Enforce auth and payload validation so invalid calls return 401/400 instead of 500.
router.post('/roadmap', requireAuth, validate(roadmapInputSchema), AIController.generateRoadmap);

export default router;
