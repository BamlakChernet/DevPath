import type { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../middleware/error.middleware';
import * as CoursesService from '../services/courses.service';

export async function getCourses(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { year, category, search } = req.query;
    let parsedYear: number | undefined;
    if (year !== undefined && year !== '') {
      parsedYear = Number(year);
      if (!Number.isInteger(parsedYear) || parsedYear < 1 || parsedYear > 6) {
        throw new ValidationError('Invalid year filter. Must be an integer between 1 and 6.');
      }
    }
    const courses = await CoursesService.getCourses({
      year: parsedYear,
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
