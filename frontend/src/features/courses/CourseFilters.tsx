import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui';
import type { CourseCategory } from '@/types/course.types';
import { formatCategory } from '@/utils/formatters';

export type CourseSortOption = 'curriculum' | 'alphabetical' | 'year';

interface CourseFiltersProps {
  years: number[];
  categories: CourseCategory[];
  selectedYear?: number;
  selectedCategory?: CourseCategory;
  sort: CourseSortOption;
  hasActiveFilters: boolean;
  onYearChange: (year?: number) => void;
  onCategoryChange: (category?: CourseCategory) => void;
  onSortChange: (sort: CourseSortOption) => void;
  onClear: () => void;
}

/**
 * Course Explorer filters. The year and category options are supplied by the
 * page from the course data, keeping the controls in sync with future curricula.
 */
export function CourseFilters({
  years,
  categories,
  selectedYear,
  selectedCategory,
  sort,
  hasActiveFilters,
  onYearChange,
  onCategoryChange,
  onSortChange,
  onClear,
}: CourseFiltersProps) {
  const selectClassName =
    'h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground lg:pb-2">
        <SlidersHorizontal className="h-4 w-4 text-brand-600" aria-hidden="true" />
        <span>Filters</span>
      </div>

      <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-1.5">
          <label htmlFor="course-year-filter" className="text-xs font-medium text-muted-foreground">
            Academic year
          </label>
          <select
            id="course-year-filter"
            value={selectedYear ?? ''}
            onChange={(event) => onYearChange(event.target.value ? Number(event.target.value) : undefined)}
            className={selectClassName}
          >
            <option value="">All years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                Year {year}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="course-category-filter" className="text-xs font-medium text-muted-foreground">
            Category
          </label>
          <select
            id="course-category-filter"
            value={selectedCategory ?? ''}
            onChange={(event) =>
              onCategoryChange((event.target.value || undefined) as CourseCategory | undefined)
            }
            className={selectClassName}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {formatCategory(category)}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="course-sort" className="text-xs font-medium text-muted-foreground">
            Sort by
          </label>
          <select
            id="course-sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value as CourseSortOption)}
            className={selectClassName}
          >
            <option value="curriculum">Curriculum order</option>
            <option value="alphabetical">Alphabetical</option>
            <option value="year">Academic year</option>
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="shrink-0 text-muted-foreground hover:text-foreground"
          onClick={onClear}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Clear filters
        </Button>
      )}
    </div>
  );
}
