import { cn } from '@/utils/cn';
import type { BreadcrumbItem } from '@/components/ui/breadcrumb';
import { Breadcrumb } from '@/components/ui/breadcrumb';

interface PageContainerProps {
  /** Page heading */
  title: string;
  /** Optional subtitle below heading */
  description?: string;
  /** Breadcrumb trail — renders above title if provided */
  breadcrumbs?: BreadcrumbItem[];
  /** Action buttons / controls rendered top-right */
  actions?: React.ReactNode;
  /** Page content */
  children: React.ReactNode;
  className?: string;
}

/**
 * Standard page container used by all app pages.
 * Provides consistent heading, breadcrumb, description, and action slot.
 */
export function PageContainer({
  title,
  description,
  breadcrumbs,
  actions,
  children,
  className,
}: PageContainerProps) {
  return (
    <div className={cn('space-y-6', className)}>
      {/* Page header */}
      <div className="space-y-2">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumb items={breadcrumbs} className="mb-1" />
        )}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h1>
            {description && (
              <p className="mt-1 text-muted-foreground leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
          </div>
          {actions && (
            <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>
          )}
        </div>
      </div>

      {/* Page content */}
      <div>{children}</div>
    </div>
  );
}
