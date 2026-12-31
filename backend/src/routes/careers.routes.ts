import { Router } from 'express';
import * as CareersController from '../controllers/careers.controller';

const router = Router();

router.get('/', CareersController.getCareers);
router.get('/:slug', CareersController.getCareer);

export default router;
