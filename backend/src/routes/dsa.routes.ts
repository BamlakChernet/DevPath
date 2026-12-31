import { Router } from 'express';
import * as DSAController from '../controllers/dsa.controller';

const router = Router();

router.get('/topics', DSAController.getDSATopics);
router.get('/graph', DSAController.getDSAGraph);
router.get('/topics/:slug', DSAController.getDSATopic);

export default router;
