import { Link } from 'react-router-dom';
import { ArrowUpRight, Microscope } from 'lucide-react';
import type { ResearchLine } from '@/domain/types/portfolio';
import { getProjectDetailRoute } from '@/config/site';
import { useI18n } from '@/hooks/useI18n';
import { getProjectById } from '@/services/projects/projectService';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Badge } from '@/components/ui/Badge';

interface ResearchLineCardProps {
  line: ResearchLine;
}

export function ResearchLineCard({ line }: ResearchLineCardProps) {
  const { t, l } = useI18n();

  return (
    <article className="surface-card flex h-full flex-col justify-between rounded-xl p-6">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <Badge variant="default">
            <Microscope className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
            {l(line.area)}
          </Badge>
          <StatusBadge status={line.status} />
        </div>

        <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
          {l(line.title)}
        </h3>

        <p className="mt-2 text-sm font-medium text-[var(--text-primary)] opacity-90">
          {l(line.objective)}
        </p>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {l(line.description)}
        </p>
      </div>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {t.research.methodsLabel}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {line.methods.map((method) => (
            <span
              key={method}
              className="font-mono rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
            >
              {method}
            </span>
          ))}
        </div>

        {line.relatedProjectIds.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-xs text-[var(--text-muted)]">
              {t.research.relatedProjectsLabel}:
            </span>
            {line.relatedProjectIds.map((projId) => {
              const project = getProjectById(projId);
              if (!project) return null;
              return (
                <Link
                  key={projId}
                  to={getProjectDetailRoute(project.slug)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)]"
                >
                  <span>{l(project.title)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
