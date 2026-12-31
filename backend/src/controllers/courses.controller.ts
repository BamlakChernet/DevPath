import type { Request, Response, NextFunction } from 'express';
import * as CoursesService from '../services/courses.service';

export async function getCourses(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { year, category, search } = req.query;
    const courses = await CoursesService.getCourses({
      year: year ? parseInt(year as string, 10) : undefined,
      category: category as string | undefined,
      search: search as string | undefined,
    });
    res.json({ success: true, data: courses, meta: { total: courses.length } });
  } catch (err) {
    next(err);
  }
}

export async function getCourse(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const course = await CoursesService.getCourse(req.params['slug'] ?? '');
    res.json({ success: true, data: course });
  } catch (err) {
    next(err);
  }
}

export async function getCourseRelationships(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await CoursesService.getCourseRelationships(req.params['slug'] ?? '');
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}

export async function getCourseGraph(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const graph = await CoursesService.getCourseGraph();
    res.json({ success: true, data: graph });
  } catch (err) {
    next(err);
  }
}
