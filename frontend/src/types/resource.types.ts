// ─────────────────────────────────────────────
// Resource Types
// ─────────────────────────────────────────────

export type ResourceType = 'book' | 'video' | 'article' | 'course' | 'tool' | 'documentation' | 'practice';

export interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  url?: string;
  description?: string;
  isFree: boolean;
}
