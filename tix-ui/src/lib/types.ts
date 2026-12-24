export interface Ticket {
  id: string
  title: string
  status: 'open' | 'in-progress' | 'review' | 'on-hold' | 'done' | 'closed'
  deps: string[]
  created: string
  type: string
  priority: number
  assignee: string
  tags: string[]
  body: string
  filename: string
  /** Relative path from tickets/ root. Empty string for root-level tickets. */
  folder: string
}

export type TicketStatus = Ticket['status']
export const STATUSES: TicketStatus[] = ['open', 'in-progress', 'review', 'on-hold', 'done', 'closed']
export const STATUS_LABELS: Record<TicketStatus, string> = {
  'open': 'Open',
  'in-progress': 'In Progress',
  'review': 'In Review',
  'on-hold': 'On Hold',
  'done': 'Done',
  'closed': 'Closed',
}
// Colors are theme tokens defined once in src/styles.css (:root and .dark).
// These maps hold CSS var() references, so anything that accepts a CSS color
// (style props, inline style strings, SVG style) follows the theme.
export const STATUS_COLORS: Record<TicketStatus, string> = {
  'open': 'var(--status-open)',
  'in-progress': 'var(--status-in-progress)',
  'review': 'var(--status-review)',
  'on-hold': 'var(--status-on-hold)',
  'done': 'var(--status-done)',
  'closed': 'var(--status-closed)',
}

export const PRIORITIES = [0, 1, 2, 3, 4] as const
export const PRIORITY_LABELS: Record<number, string> = {
  0: 'Urgent', 1: 'High', 2: 'Medium', 3: 'Low', 4: 'No priority',
}
export const PRIORITY_FULL_LABELS: Record<number, string> = {
  0: 'P0 — Critical', 1: 'P1 — High', 2: 'P2 — Medium', 3: 'P3 — Low', 4: 'P4 — None',
}

export const TYPES = ['task', 'bug', 'feature', 'epic'] as const
export const TYPE_LABELS: Record<string, string> = {
  task: 'Task', bug: 'Bug', feature: 'Feature', epic: 'Epic',
}
export const TYPE_COLORS: Record<string, string> = {
  task: 'var(--type-task)', bug: 'var(--type-bug)', feature: 'var(--type-feature)', epic: 'var(--type-epic)',
}

export type GroupBy = 'status' | 'priority' | 'type' | 'folder' | 'none'
export type SortBy = 'priority' | 'title' | 'created' | 'status'
export type SortDir = 'asc' | 'desc'
export type ViewMode = 'list' | 'board'
