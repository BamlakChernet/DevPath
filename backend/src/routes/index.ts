import { Router } from 'express';
import coursesRouter from './courses.routes';
import careersRouter from './careers.routes';
import skillsRouter from './skills.routes';
import progressRouter from './progress.routes';
import dsaRouter from './dsa.routes';
import roadmapRouter from './roadmap.routes';
import aiRouter from './ai.routes';

const router = Router();

router.use('/courses', coursesRouter);
router.use('/careers', careersRouter);
router.use('/skills', skillsRouter);
router.use('/progress', progressRouter);
router.use('/dsa', dsaRouter);
router.use('/roadmap', roadmapRouter);
router.use('/ai', aiRouter);

export default router;
