import type { Request, Response, NextFunction } from 'express';
import * as SkillsService from '../services/skills.service';

export async function getSkills(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { category, career } = req.query;
    const skills = await SkillsService.getSkills({
      category: category as string | undefined,
      career: career as string | undefined,
    });
    res.json({ success: true, data: skills });
  } catch (err) {
    next(err);
  }
}
