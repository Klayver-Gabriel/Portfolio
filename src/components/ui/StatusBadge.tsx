import type { ProjectStatus } from '@/domain/types/portfolio';
import { useI18n } from '@/hooks/useI18n';

interface StatusBadgeProps {
  status: ProjectStatus;
}

const STATUS_STYLE_MAP: Record<
  ProjectStatus,
  { color: string; bg: string; dot: string }
> = {
  completed: {
    color: 'var(--status-completed)',
    bg: 'var(--status-completed-bg)',
    dot: 'var(--status-completed)',
  },
  in_progress: {
    color: 'var(--status-progress)',
    bg: 'var(--status-progress-bg)',
    dot: 'var(--status-progress)',
  },
  experimental: {
    color: 'var(--status-experimental)',
    bg: 'var(--status-experimental-bg)',
    dot: 'var(--status-experimental)',
  },
  research: {
    color: 'var(--status-research)',
    bg: 'var(--status-research-bg)',
    dot: 'var(--status-research)',
  },
  planned: {
    color: 'var(--status-planned)',
    bg: 'var(--status-planned-bg)',
    dot: 'var(--status-planned)',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { t } = useI18n();
  const style = STATUS_STYLE_MAP[status];

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
      style={{ color: style.color, backgroundColor: style.bg }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: style.dot }}
        aria-hidden="true"
      />
      {t.status[status]}
    </span>
  );
}
