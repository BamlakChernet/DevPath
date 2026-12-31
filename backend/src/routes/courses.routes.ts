import { Router } from 'express';
import * as CoursesController from '../controllers/courses.controller';

const router = Router();

// GET /api/v1/courses
router.get('/', CoursesController.getCourses);

// GET /api/v1/courses/graph — must come before /:slug to avoid conflict
router.get('/graph', CoursesController.getCourseGraph);

// GET /api/v1/courses/:slug
router.get('/:slug', CoursesController.getCourse);

// GET /api/v1/courses/:slug/relationships
router.get('/:slug/relationships', CoursesController.getCourseRelationships);

export default router;
