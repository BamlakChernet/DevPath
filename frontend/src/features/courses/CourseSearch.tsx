import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui';

interface CourseSearchProps {
  value: string;
  onChange: (value: string) => void;
}

/**
 * Accessible course search input shared by the Course Explorer controls.
 */
export function CourseSearch({ value, onChange }: CourseSearchProps) {
  return (
    <div className="relative w-full">
      <label htmlFor="course-search" className="sr-only">
        Search courses
      </label>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        id="course-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search courses..."
        className="h-10 w-full rounded-md border border-input bg-background py-2 pl-10 pr-10 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      />
      {value && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-0 top-0 h-10 w-10 text-muted-foreground hover:text-foreground"
          onClick={() => onChange('')}
          aria-label="Clear course search"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
