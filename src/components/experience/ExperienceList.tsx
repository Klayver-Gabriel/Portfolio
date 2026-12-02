import { Link } from 'react-router-dom';
import { Briefcase, FlaskConical, ArrowUpRight } from 'lucide-react';
import type { Experience } from '@/domain/types/portfolio';
import { getProjectDetailRoute } from '@/config/site';
import { useI18n } from '@/hooks/useI18n';
import { getProjectById } from '@/services/projects/projectService';
import { Badge } from '@/components/ui/Badge';

interface ExperienceListProps {
  experiences: Experience[];
}

export function ExperienceList({ experiences }: ExperienceListProps) {
  const { t, l, ll } = useI18n();

  return (
    <div className="space-y-4">
      {experiences.map((exp) => {
        const isResearch = exp.type === 'research';
        const Icon = isResearch ? FlaskConical : Briefcase;

        return (
          <article key={exp.id} className="surface-card rounded-xl p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {l(exp.role)}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    {l(exp.organization)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">{t.experienceTypes[exp.type]}</Badge>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {l(exp.period)}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {l(exp.description)}
            </p>

            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t.research.responsibilitiesLabel}
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-secondary)]">
                {ll(exp.responsibilities).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {exp.relatedProjectIds.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {exp.relatedProjectIds.map((projId) => {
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
      })}
    </div>
  );
}
