import type { Request, Response, NextFunction } from 'express';
import * as AuthService from '../services/auth.service';
import type { LoginInput, RegisterInput, UpdateProfileInput } from '../services/auth.service';

export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = await AuthService.registerStudent(req.body as RegisterInput);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = await AuthService.loginStudent(req.body as LoginInput);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await AuthService.getCurrentStudent(req.userId!);
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
}

export async function updateMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await AuthService.updateCurrentStudent(
      req.userId!,
      req.body as UpdateProfileInput,
    );
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
}
