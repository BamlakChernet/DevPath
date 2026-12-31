import { cn } from '@/utils/cn';

/**
 * Skeleton loading placeholder.
 * Use while content is loading to prevent layout shift.
 */
export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-muted', className)}
      aria-hidden="true"
      {...props}
    />
  );
}
