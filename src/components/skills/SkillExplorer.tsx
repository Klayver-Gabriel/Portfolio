import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cpu, Eye, Code2, Server, X, FolderGit2 } from 'lucide-react';
import type { Project, Skill } from '@/domain/types/portfolio';
import { getProjectDetailRoute, getProjectsFilteredRoute } from '@/config/site';
import { useI18n } from '@/hooks/useI18n';
import {
  getRelatedProjectsForSkill,
  getSkillCategories,
  getSkillsByCategory,
} from '@/services/content/contentService';
import { StatusBadge } from '@/components/ui/StatusBadge';

const CATEGORY_ICONS: Record<string, typeof Cpu> = {
  'ai-ml': Cpu,
  'cv-ip': Eye,
  'software-dev': Code2,
  'infra-tools': Server,
};

interface SkillExplorerProps {
  sourceProjects?: Project[];
}

export function SkillExplorer({ sourceProjects }: SkillExplorerProps) {
  const { t, l } = useI18n();
  const categories = getSkillCategories();
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const relatedProjects = selectedSkill
    ? getRelatedProjectsForSkill(selectedSkill, sourceProjects)
    : [];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Cpu;
          const skills = getSkillsByCategory(category.id);

          return (
            <section
              key={category.id}
              className="surface-card rounded-xl p-6"
              aria-labelledby={`skill-cat-${category.id}`}
            >
              <div className="mb-4 flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id={`skill-cat-${category.id}`}
                    className="text-base font-bold text-[var(--text-primary)]"
                  >
                    {l(category.name)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {l(category.description)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => {
                  const isSelected = selectedSkill?.id === skill.id;
                  const count = getRelatedProjectsForSkill(skill, sourceProjects).length;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() =>
                        setSelectedSkill((prev) => (prev?.id === skill.id ? null : skill))
                      }
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isSelected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated-hover)]'
                      }`}
                    >
                      <span>{skill.name}</span>
                      {count > 0 && (
                        <span className="font-mono rounded bg-[var(--bg-elevated)] px-1.5 py-0.2 text-[10px] text-[var(--text-muted)]">
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Selected skill details & linked projects */}
      {selectedSkill && (
        <div
          role="region"
          aria-label={`${selectedSkill.name}`}
          className="surface-card rounded-xl border-[var(--accent-primary-border)] p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                {t.skills.relatedProjectsTitle}
              </p>
              <h3 className="mt-1 text-xl font-bold text-[var(--text-primary)]">
                {selectedSkill.name}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {l(selectedSkill.description)}
              </p>
              {selectedSkill.familiarity && (
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  <strong className="text-[var(--text-secondary)]">
                    {t.skills.familiarityLabel}:
                  </strong>{' '}
                  {l(selectedSkill.familiarity)}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              aria-label={t.skills.closeModal}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
            {relatedProjects.length > 0 ? (
              <>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedProjects.map((project) => (
                    <Link
                      key={project.id}
                      to={getProjectDetailRoute(project.slug)}
                      className="group flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 transition-colors hover:border-[var(--accent-primary-border)]"
                    >
                      <div>
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <FolderGit2
                            className="h-4 w-4 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <StatusBadge status={project.status} />
                        </div>
                        <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                          {l(project.title)}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                          {l(project.shortDescription)}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)]">
                        {t.projects.viewCaseStudy}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mt-4">
                  <Link
                    to={getProjectsFilteredRoute({ tech: selectedSkill.name })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)]"
                  >
                    <span>{t.skills.filterInCatalog}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-sm text-[var(--text-muted)]">{t.skills.noRelatedProjects}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
