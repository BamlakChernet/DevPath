import type { Request, Response, NextFunction } from 'express';
import * as CareersService from '../services/careers.service';

export async function getCareers(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const careers = await CareersService.getCareers();
    res.json({ success: true, data: careers });
  } catch (err) {
    next(err);
  }
}

export async function getCareer(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const career = await CareersService.getCareer(req.params['slug'] ?? '');
    res.json({ success: true, data: career });
  } catch (err) {
    next(err);
  }
}
