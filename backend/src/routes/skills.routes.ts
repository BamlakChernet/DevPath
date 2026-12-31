import { Router } from 'express';
import * as SkillsController from '../controllers/skills.controller';

const router = Router();

router.get('/', SkillsController.getSkills);

export default router;
