import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

interface LoadingSpinnerProps {
  /** Size in Tailwind classes — defaults to h-6 w-6 */
  size?: string;
  className?: string;
  label?: string;
}

/**
 * Accessible loading spinner.
 * Used inline within components and as a full-page loader via PageLoader.
 */
export function LoadingSpinner({ size = 'h-6 w-6', className, label = 'Loading…' }: LoadingSpinnerProps) {
  return (
    <span role="status" aria-label={label} className={cn('inline-flex items-center justify-center', className)}>
      <Loader2 className={cn('animate-spin text-brand-600', size)} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/**
 * Full-page / full-section loading state.
 * Centers the spinner with optional message.
 */
export function PageLoader({ message = 'Loading…' }: { message?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center min-h-[40vh] gap-3 text-muted-foreground"
    >
      <Loader2 className="h-8 w-8 animate-spin text-brand-600" aria-hidden="true" />
      <p className="text-sm">{message}</p>
      <span className="sr-only">{message}</span>
    </div>
  );
}
