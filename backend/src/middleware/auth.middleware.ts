/**
 * Authentication middleware.
 *
 * MVP: passes through all requests (auth is not required for the hackathon demo).
 * The session_id query param is used instead for anonymous progress tracking.
 *
 * When auth is enabled:
 *   1. Uncomment the JWT verification logic
 *   2. Add the 'requireAuth' middleware to routes that need it
 *   3. Replace session_id with the authenticated user's ID
 */

import type { Request, Response, NextFunction } from 'express';

// Extend Express Request to carry optional user context
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      userId?: string;
      sessionId?: string;
    }
  }
}

/**
 * Extracts session_id from query param and attaches it to the request.
 * Used for anonymous demo progress tracking.
 */
export function sessionMiddleware(req: Request, _res: Response, next: NextFunction): void {
  req.sessionId = (req.query['session_id'] as string) ?? 'default';
  next();
}

/**
 * Stub auth middleware — replace with real JWT verification when auth is enabled.
 * Currently passes all requests through.
 */
export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  // TODO: verify Supabase/JWT token from Authorization header
  // const token = req.headers.authorization?.replace('Bearer ', '');
  // if (token) { req.userId = verifyToken(token).sub; }
  next();
}

/**
 * Enforces authentication — returns 401 if no user is identified.
 * Not used in MVP. Attach to protected routes when auth is implemented.
 */
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.userId) {
    res.status(401).json({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Authentication required' },
    });
    return;
  }
  next();
}
