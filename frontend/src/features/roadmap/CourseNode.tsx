import { Handle, Position, type NodeProps } from 'reactflow';
import { cn } from '@/utils/cn';
import { PROGRESS_LABELS } from '@/utils/progressUtils';
import type { CourseCategory } from '@/types/course.types';
import type { ProgressStatus } from '@/types/progress.types';

export interface RoadmapCourseNodeData {
  slug: string;
  name: string;
  academicYear?: number;
  category?: CourseCategory;
  progressStatus: ProgressStatus;
  isSelected: boolean;
  isHighlighted: boolean;
  isDimmed: boolean;
}

const CATEGORY_BORDER: Record<CourseCategory, string> = {
  foundation: 'border-l-violet-500',
  core: 'border-l-blue-500',
  advanced: 'border-l-emerald-500',
  elective: 'border-l-slate-400',
};

const PROGRESS_DOT: Record<ProgressStatus, string> = {
  not_started: 'bg-slate-300',
  started: 'bg-yellow-400',
  in_progress: 'bg-blue-500',
  completed: 'bg-green-500',
  needs_review: 'bg-pink-500',
};

export function RoadmapCourseNode({ data }: NodeProps<RoadmapCourseNodeData>) {
  const borderClass = data.category ? CATEGORY_BORDER[data.category] : 'border-l-brand-500';

  return (
    <div
      className={cn(
        'w-[228px] rounded-lg border border-l-4 bg-card px-3 py-2.5 shadow-sm transition-all duration-150',
        borderClass,
        data.isSelected && 'border-brand-600 ring-2 ring-brand-500/40 shadow-md',
        !data.isSelected && data.isHighlighted && 'border-brand-300 shadow',
        data.isDimmed && 'opacity-30',
      )}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border-white !bg-slate-400"
      />

      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold leading-snug text-foreground line-clamp-2">
          {data.name}
        </p>
        {data.progressStatus !== 'not_started' && (
          <span
            className={cn(
              'mt-0.5 h-2.5 w-2.5 flex-shrink-0 rounded-full',
              PROGRESS_DOT[data.progressStatus],
            )}
            title={PROGRESS_LABELS[data.progressStatus]}
            aria-label={`Progress: ${PROGRESS_LABELS[data.progressStatus]}`}
          />
        )}
      </div>

      <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted-foreground">
        <span>{data.academicYear ? `Year ${data.academicYear}` : 'Curriculum'}</span>
        {data.progressStatus !== 'not_started' && (
          <span className="font-medium text-foreground/80">
            {PROGRESS_LABELS[data.progressStatus]}
          </span>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !border-white !bg-slate-400"
      />
    </div>
  );
}
