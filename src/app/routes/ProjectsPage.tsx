import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterX, Search } from 'lucide-react';
import type { Project, ProjectStatus } from '@/domain/types/portfolio';
import { useI18n } from '@/hooks/useI18n';
import { useSeo } from '@/hooks/useSeo';
import {
  filterAndSortProjects,
  getAllAvailableTechnologies,
  getProjectCategories,
  getTechnicalAreas,
  type ProjectSortOption,
} from '@/services/projects/projectService';
import { ProjectCard } from '@/components/projects/ProjectCard';

interface ProjectsPageProps {
  sourceProjects?: Project[];
}

const STATUS_OPTIONS: ProjectStatus[] = [
  'completed',
  'in_progress',
  'research',
  'experimental',
  'planned',
];

export function ProjectsPage({ sourceProjects }: ProjectsPageProps) {
  const { t, l, locale } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const categories = getProjectCategories();
  const areas = getTechnicalAreas();
  const technologies = useMemo(
    () => getAllAvailableTechnologies(sourceProjects),
    [sourceProjects],
  );

  const initialTech = searchParams.get('tech') ?? 'all';
  const initialCategory = searchParams.get('category') ?? 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryId, setCategoryId] = useState(initialCategory);
  const [areaId, setAreaId] = useState('all');
  const [status, setStatus] = useState<ProjectStatus | 'all'>('all');
  const [technology, setTechnology] = useState(
    technologies.includes(initialTech) ? initialTech : 'all',
  );
  const [sortBy, setSortBy] = useState<ProjectSortOption>('featured');

  useSeo({
    title: `${t.projects.title} | Portfólio`,
    description: t.projects.subtitle,
  });

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    categoryId !== 'all' ||
    areaId !== 'all' ||
    status !== 'all' ||
    technology !== 'all';

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryId('all');
    setAreaId('all');
    setStatus('all');
    setTechnology('all');
    setSortBy('featured');
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(
        {
          categoryId,
          areaId,
          status,
          technology,
          searchQuery,
          sortBy,
          locale,
        },
        sourceProjects,
      ),
    [categoryId, areaId, status, technology, searchQuery, sortBy, locale, sourceProjects],
  );

  const selectClass =
    'w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl border-b border-[var(--border-subtle)] pb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {t.projects.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {t.projects.subtitle}
        </p>
      </header>

      {/* Filter & Search Bar */}
      <section
        aria-label="Project filters"
        className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <div className="sm:col-span-2">
            <label htmlFor="project-search" className="sr-only">
              {t.projects.searchPlaceholder}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.projects.searchPlaceholder}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2 pr-3 pl-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="filter-category" className="sr-only">
              {t.projects.filterCategory}
            </label>
            <select
              id="filter-category"
              aria-label={t.projects.filterCategory}
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className={selectClass}
            >
              <option value="all">{t.projects.allCategories}</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {l(cat.name)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-area" className="sr-only">
              {t.projects.filterArea}
            </label>
            <select
              id="filter-area"
              aria-label={t.projects.filterArea}
              value={areaId}
              onChange={(e) => setAreaId(e.target.value)}
              className={selectClass}
            >
              <option value="all">{t.projects.allAreas}</option>
              {areas.map((area) => (
                <option key={area.id} value={area.id}>
                  {l(area.name)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-status" className="sr-only">
              {t.projects.filterStatus}
            </label>
            <select
              id="filter-status"
              aria-label={t.projects.filterStatus}
              value={status}
              onChange={(e) => setStatus(e.target.value as ProjectStatus | 'all')}
              className={selectClass}
            >
              <option value="all">{t.projects.allStatuses}</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {t.status[st]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-tech" className="sr-only">
              {t.projects.filterTechnology}
            </label>
            <select
              id="filter-tech"
              aria-label={t.projects.filterTechnology}
              value={technology}
              onChange={(e) => setTechnology(e.target.value)}
              className={selectClass}
            >
              <option value="all">{t.projects.allTechnologies}</option>
              {technologies.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3">
          <p className="font-mono text-xs text-[var(--text-muted)]">
            {t.projects.resultsCount.replace('{count}', String(filteredProjects.length))}
          </p>

          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)]"
              >
                <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
                {t.projects.clearFilters}
              </button>
            )}

            <div className="flex items-center gap-2">
              <label htmlFor="sort-projects" className="text-xs text-[var(--text-muted)]">
                {t.projects.sortBy}:
              </label>
              <select
                id="sort-projects"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as ProjectSortOption)}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
              >
                <option value="featured">{t.projects.sortFeatured}</option>
                <option value="recent">{t.projects.sortDate}</option>
                <option value="title">{t.projects.sortTitle}</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid or Empty State */}
      {filteredProjects.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="surface-card mt-10 rounded-xl p-10 text-center">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {t.projects.emptyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
            {t.projects.emptyDescription}
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-slate-950"
          >
            <FilterX className="h-4 w-4" aria-hidden="true" />
            {t.projects.clearFilters}
          </button>
        </div>
      )}
    </div>
  );
}
