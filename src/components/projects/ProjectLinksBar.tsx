import { BookOpen, ExternalLink, FileText, GitBranch, Lock } from 'lucide-react';
import type { Project } from '@/domain/types/portfolio';
import { useI18n } from '@/hooks/useI18n';

interface ProjectLinksBarProps {
  project: Project;
  compact?: boolean;
}

export function ProjectLinksBar({ project, compact = false }: ProjectLinksBarProps) {
  const { t } = useI18n();

  const btnClass = compact
    ? 'inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
    : 'inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.repositoryVisibility === 'public' && project.repositoryUrl && (
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={btnClass}
        >
          <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.projects.publicRepoButton}</span>
        </a>
      )}

      {project.repositoryVisibility === 'private' && (
        <span
          className={`inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)] ${
            compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-2 text-xs font-medium'
          }`}
        >
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.projects.privateRepoBadge}</span>
        </span>
      )}

      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={btnClass}
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.projects.demoButton}</span>
        </a>
      )}

      {project.documentationUrl && (
        <a
          href={project.documentationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={btnClass}
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.projects.docsButton}</span>
        </a>
      )}

      {project.publicationUrl && (
        <a
          href={project.publicationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={btnClass}
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.projects.publicationButton}</span>
        </a>
      )}
    </div>
  );
}
