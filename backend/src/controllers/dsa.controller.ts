import type { Request, Response, NextFunction } from 'express';
import * as DSAService from '../services/dsa.service';

export async function getDSATopics(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const topics = await DSAService.getDSATopics();
    res.json({ success: true, data: topics });
  } catch (err) {
    next(err);
  }
}

export async function getDSATopic(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const topic = await DSAService.getDSATopic(req.params['slug'] ?? '');
    res.json({ success: true, data: topic });
  } catch (err) {
    next(err);
  }
}

export async function getDSAGraph(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const graph = await DSAService.getDSAGraph();
    res.json({ success: true, data: graph });
  } catch (err) {
    next(err);
  }
}
