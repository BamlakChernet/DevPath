import type { Request, Response, NextFunction } from 'express';
import * as DashboardService from '../services/dashboard.service';

export async function getDashboard(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = await DashboardService.getDashboardData(req.userId!);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
}
