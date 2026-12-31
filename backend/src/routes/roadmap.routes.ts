import { Router } from 'express';
import * as RoadmapController from '../controllers/roadmap.controller';

const router = Router();

router.get('/', RoadmapController.getRoadmap);

export default router;
