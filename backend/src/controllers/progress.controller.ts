import type { Request, Response, NextFunction } from 'express';
import * as ProgressService from '../services/progress.service';

export async function getProgressSummary(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const sessionId = req.query['session_id'] as string | undefined;
    const summary = await ProgressService.getProgressSummary(sessionId);
    res.json({ success: true, data: summary });
  } catch (err) {
    next(err);
  }
}

export async function getCourseProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const sessionId = req.query['session_id'] as string | undefined;
    const progress = await ProgressService.getCourseProgress(sessionId);
    res.json({ success: true, data: progress });
  } catch (err) {
    next(err);
  }
}

export async function updateCourseProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const sessionId = req.query['session_id'] as string | undefined;
    const updated = await ProgressService.updateCourseProgress(
      req.params['slug'] ?? '',
      req.body as Record<string, unknown>,
      sessionId,
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

export async function updateSkillProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const sessionId = req.query['session_id'] as string | undefined;
    const updated = await ProgressService.updateSkillProgress(
      req.params['slug'] ?? '',
      req.body as Record<string, unknown>,
      sessionId,
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

export async function getDSAProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const sessionId = req.query['session_id'] as string | undefined;
    const progress = await ProgressService.getDSAProgress(sessionId);
    res.json({ success: true, data: progress });
  } catch (err) {
    next(err);
  }
}

export async function updateDSAProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const sessionId = req.query['session_id'] as string | undefined;
    const updated = await ProgressService.updateDSAProgress(
      req.params['slug'] ?? '',
      req.body as Record<string, unknown>,
      sessionId,
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}
