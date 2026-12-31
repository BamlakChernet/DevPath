/**
 * Request validation middleware using Zod.
 *
 * Usage:
 *   router.patch('/:slug', validate(updateProgressSchema), controller.update);
 */

import type { Request, Response, NextFunction } from 'express';
import { z, type ZodSchema } from 'zod';
import { ValidationError } from './error.middleware';

export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const details: Record<string, string> = {};
      result.error.errors.forEach((e) => {
        details[e.path.join('.')] = e.message;
      });
      return next(new ValidationError('Validation failed', details));
    }
    req.body = result.data;
    next();
  };
}

// ── Reusable schemas ──────────────────────────────────────────────────────────

export const updateCourseProgressSchema = z.object({
  status: z
    .enum(['not_started', 'started', 'in_progress', 'completed', 'needs_review'])
    .optional(),
  progressPercentage: z.number().min(0).max(100).optional(),
  notes: z.string().max(2000).optional(),
});

export const updateDSAProgressSchema = z.object({
  status: z
    .enum(['not_started', 'started', 'in_progress', 'completed', 'needs_review'])
    .optional(),
  problemsAttempted: z.number().min(0).optional(),
  problemsSolved: z.number().min(0).optional(),
  needsReview: z.boolean().optional(),
});

export const roadmapInputSchema = z.object({
  currentLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  universityYear: z.number().min(1).max(6).optional(),
  completedCourses: z.array(z.string()),
  currentSkills: z.array(z.string()),
  careerGoal: z.string(),
  availableHoursPerWeek: z.number().min(1).max(168),
  weakAreas: z.array(z.string()).optional(),
  targetTimeframeWeeks: z.number().min(1).optional(),
});
