import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default:     'bg-brand-100 text-brand-700',
        secondary:   'bg-secondary text-secondary-foreground',
        outline:     'border border-border text-foreground',
        destructive: 'bg-red-100 text-red-700',
        // Semantic variants used throughout DevPath
        foundation:  'bg-violet-100 text-violet-700',
        core:        'bg-blue-100 text-blue-700',
        advanced:    'bg-emerald-100 text-emerald-700',
        elective:    'bg-slate-100 text-slate-600',
        // Interview relevance
        low:         'bg-slate-100 text-slate-600',
        medium:      'bg-yellow-100 text-yellow-700',
        high:        'bg-orange-100 text-orange-700',
        critical:    'bg-red-100 text-red-700',
        // Progress
        'not-started':  'bg-slate-100 text-slate-600',
        started:        'bg-yellow-100 text-yellow-700',
        'in-progress':  'bg-blue-100 text-blue-700',
        completed:      'bg-green-100 text-green-700',
        'needs-review': 'bg-pink-100 text-pink-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export { Badge, badgeVariants };
