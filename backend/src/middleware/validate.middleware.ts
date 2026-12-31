/**
 * Request validation middleware using Zod.
 */

import type { Request, Response, NextFunction } from 'express';
import { z, type ZodSchema } from 'zod';
import { ValidationError } from './error.middleware';

export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const details: Record<string, string> = {};
      result.error.issues.forEach((e) => {
        details[e.path.join('.') || 'body'] = e.message;
      });
      return next(new ValidationError('Validation failed', details));
    }
    req.body = result.data;
    next();
  };
}

// ── Auth schemas ──────────────────────────────────────────────────────────────

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(120, 'Name must be at most 120 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(255, 'Email must be at most 255 characters.')
    .transform((v) => v.toLowerCase()),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.')
    .max(128, 'Password must be at most 128 characters.'),
  academicYear: z
    .number()
    .int('Academic year must be a whole number.')
    .min(1, 'Academic year must be between 1 and 6.')
    .max(6, 'Academic year must be between 1 and 6.')
    .nullable()
    .optional(),
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .transform((v) => v.toLowerCase()),
  password: z.string().min(1, 'Password is required.'),
});

export const updateProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters.')
      .max(120, 'Name must be at most 120 characters.')
      .optional(),
    academicYear: z
      .number()
      .int('Academic year must be a whole number.')
      .min(1, 'Academic year must be between 1 and 6.')
      .max(6, 'Academic year must be between 1 and 6.')
      .nullable()
      .optional(),
  })
  .refine((data) => data.name !== undefined || data.academicYear !== undefined, {
    message: 'Provide at least one profile field to update.',
  });

// ── Progress schemas ──────────────────────────────────────────────────────────

const progressStatusEnum = z.enum([
  'not_started',
  'started',
  'in_progress',
  'completed',
  'needs_review',
]);

export const updateCourseProgressSchema = z.object({
  status: progressStatusEnum.optional(),
  progressPercentage: z.number().int().min(0).max(100).optional(),
  notes: z.string().max(2000).nullable().optional(),
});

export const updateSkillProgressSchema = z.object({
  status: progressStatusEnum.optional(),
  progressPercentage: z.number().int().min(0).max(100).optional(),
});

export const updateDSAProgressSchema = z.object({
  status: progressStatusEnum.optional(),
  problemsAttempted: z.number().int().min(0).max(10000).optional(),
  problemsSolved: z.number().int().min(0).max(10000).optional(),
  needsReview: z.boolean().optional(),
});

// ── AI schema ─────────────────────────────────────────────────────────────────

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
