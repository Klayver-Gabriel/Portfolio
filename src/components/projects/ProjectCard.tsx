import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers, Lock, Star } from 'lucide-react';
import type { Project } from '@/domain/types/portfolio';
import { getProjectDetailRoute } from '@/config/site';
import { useI18n } from '@/hooks/useI18n';
import { getCategoryById } from '@/services/projects/projectService';
import { Badge } from '@/components/ui/Badge';
import { StatusBadge } from '@/components/ui/StatusBadge';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t, l } = useI18n();
  const category = getCategoryById(project.categoryId);
  const isOwnProduct = project.projectType === 'personal';

  const visibleTechs = project.technologies.slice(0, 4);
  const extraTechCount = Math.max(0, project.technologies.length - visibleTechs.length);

  return (
    <article
      className={`surface-card surface-card-interactive relative flex h-full flex-col justify-between rounded-xl p-6 ${
        isOwnProduct ? 'border-t-2 border-t-[var(--accent-primary)]' : ''
      }`}
    >
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <Badge variant={isOwnProduct ? 'accent' : 'default'}>
                {isOwnProduct && <Star className="h-3 w-3" aria-hidden="true" />}
                {l(category.name)}
              </Badge>
            )}
          </div>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
          <Link
            to={getProjectDetailRoute(project.slug)}
            className="transition-colors hover:text-[var(--accent-primary)] focus-visible:underline"
          >
            {l(project.title)}
          </Link>
        </h3>

        <p className="mt-1.5 text-xs font-medium text-[var(--accent-primary)]">
          {l(project.role)}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {l(project.shortDescription)}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {visibleTechs.map((tech) => (
            <span
              key={tech}
              className="font-mono rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
          {extraTechCount > 0 && (
            <span className="font-mono rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
              +{extraTechCount}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-3">
          {project.repositoryVisibility === 'private' ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              {t.projects.privateRepoBadge}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {t.projectTypes[project.projectType]}
            </span>
          )}

          <Link
            to={getProjectDetailRoute(project.slug)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-primary-hover)]"
          >
            <span>{t.projects.viewCaseStudy}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
