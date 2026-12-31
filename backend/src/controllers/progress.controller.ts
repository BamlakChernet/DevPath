import type { Request, Response, NextFunction } from 'express';
import * as ProgressService from '../services/progress.service';
import type {
  UpdateCourseProgressInput,
  UpdateDSAProgressInput,
  UpdateSkillProgressInput,
} from '../services/progress.service';

export async function getProgressSummary(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const summary = await ProgressService.getProgressSummary(req.userId!);
    res.json({ success: true, data: summary });
  } catch (err) {
    next(err);
  }
}

export async function getCourseProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const progress = await ProgressService.getCourseProgress(req.userId!);
    res.json({ success: true, data: progress });
  } catch (err) {
    next(err);
  }
}

export async function updateCourseProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const updated = await ProgressService.updateCourseProgress(
      req.userId!,
      req.params['slug'] ?? '',
      req.body as UpdateCourseProgressInput,
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

export async function resetCourseProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = await ProgressService.resetCourseProgress(
      req.userId!,
      req.params['slug'] ?? '',
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function getSkillProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const progress = await ProgressService.getSkillProgress(req.userId!);
    res.json({ success: true, data: progress });
  } catch (err) {
    next(err);
  }
}

export async function updateSkillProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const updated = await ProgressService.updateSkillProgress(
      req.userId!,
      req.params['slug'] ?? '',
      req.body as UpdateSkillProgressInput,
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

export async function resetSkillProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = await ProgressService.resetSkillProgress(
      req.userId!,
      req.params['slug'] ?? '',
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function getDSAProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const progress = await ProgressService.getDSAProgress(req.userId!);
    res.json({ success: true, data: progress });
  } catch (err) {
    next(err);
  }
}

export async function updateDSAProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const updated = await ProgressService.updateDSAProgress(
      req.userId!,
      req.params['slug'] ?? '',
      req.body as UpdateDSAProgressInput,
    );
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

export async function resetDSAProgress(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = await ProgressService.resetDSAProgress(
      req.userId!,
      req.params['slug'] ?? '',
    );
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}
