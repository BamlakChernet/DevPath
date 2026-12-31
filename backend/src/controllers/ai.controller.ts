import type { Request, Response, NextFunction } from 'express';
import * as AIService from '../services/ai.service';
import type { RoadmapInput } from '../types/shared.types';

export async function generateRoadmap(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const input = req.body as RoadmapInput;
    const result = await AIService.generateRoadmap(input);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}
