import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../middleware/error.middleware';

export async function generateRoadmap(_req: Request, _res: Response, next: NextFunction): Promise<void> {
  next(
    new AppError(
      'NOT_IMPLEMENTED',
      'Personalized AI roadmap generation is not yet available. Use /api/v1/dashboard for progress-based course recommendations.',
      501,
    ),
  );
}
