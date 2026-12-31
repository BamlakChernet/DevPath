import type { Request, Response, NextFunction } from 'express';
import * as RoadmapService from '../services/roadmap.service';

export async function getRoadmap(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { career, year, level } = req.query;
    const roadmap = await RoadmapService.getRoadmap({
      career: career as string | undefined,
      year: year ? parseInt(year as string, 10) : undefined,
      level: level as string | undefined,
    });
    res.json({ success: true, data: roadmap });
  } catch (err) {
    next(err);
  }
}
