/**
 * Re-exports the custom error classes for convenience.
 * Import from here rather than from middleware/error.middleware.ts
 * when creating errors in services and controllers.
 */
export { AppError, NotFoundError, ValidationError } from '../middleware/error.middleware';
