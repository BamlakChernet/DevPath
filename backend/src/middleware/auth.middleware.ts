import type { Request, Response, NextFunction } from 'express';
import { verifyAuthToken } from '../utils/auth';

// Extend Express Request to carry authenticated user context
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      userId?: string;
      userEmail?: string;
    }
  }
}

function extractBearerToken(headerValue: string | undefined): string | null {
  if (!headerValue) return null;
  const parts = headerValue.split(' ');
  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') return null;
  const token = parts[1].trim();
  return token.length > 0 ? token : null;
}

/**
 * Attaches userId/userEmail when a valid Bearer token is present.
 * Never rejects unauthenticated requests.
 */
export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  const token = extractBearerToken(req.headers.authorization);
  if (token) {
    try {
      const payload = verifyAuthToken(token);
      req.userId = payload.sub;
      req.userEmail = payload.email;
    } catch {
      // Invalid/expired token ignored on optional-auth routes
    }
  }
  next();
}

/**
 * Enforces JWT authentication — returns 401 if token is missing, invalid, or expired.
 */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req.headers.authorization);
  if (!token) {
    res.status(401).json({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Authentication required. Please log in.' },
    });
    return;
  }

  try {
    const payload = verifyAuthToken(token);
    req.userId = payload.sub;
    req.userEmail = payload.email;
    next();
  } catch {
    res.status(401).json({
      success: false,
      error: { code: 'INVALID_TOKEN', message: 'Your session has expired or is invalid. Please log in again.' },
    });
  }
}
