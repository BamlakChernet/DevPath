import { Router } from 'express';
import * as AIController from '../controllers/ai.controller';

const router = Router();

router.post('/roadmap', AIController.generateRoadmap);

export default router;
