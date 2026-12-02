import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, CircleDashed, Clock, Layers, ShieldAlert } from 'lucide-react';
import type { FeatureMaturity, Project } from '@/domain/types/portfolio';
import { getProjectDetailRoute, SITE_CONFIG } from '@/config/site';
import { useI18n } from '@/hooks/useI18n';
import { useSeo } from '@/hooks/useSeo';
import {
  getAreaById,
  getCategoryById,
  getProjectBySlug,
  getVisibleProjects,
} from '@/services/projects/projectService';
import { Badge } from '@/components/ui/Badge';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ProjectLinksBar } from '@/components/projects/ProjectLinksBar';
import { ConceptualDiagram } from '@/components/projects/ConceptualDiagram';

interface ProjectDetailPageProps {
  sourceProjects?: Project[];
  overrideSlug?: string;
}

export function ProjectDetailPage({
  sourceProjects,
  overrideSlug,
}: ProjectDetailPageProps) {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const slug = overrideSlug ?? paramSlug ?? '';
  const { t, l, ll } = useI18n();

  const project = getProjectBySlug(slug, sourceProjects);

  useSeo({
    title: project ? `${l(project.title)} | Estudo de Caso` : t.projects.notFoundTitle,
    description: project ? l(project.shortDescription) : t.projects.notFoundDescription,
  });

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          {t.projects.notFoundTitle}
        </h1>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          {t.projects.notFoundDescription}
        </p>
        <Link
          to={SITE_CONFIG.routes.projects}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.projects.backToProjects}
        </Link>
      </div>
    );
  }

  const category = getCategoryById(project.categoryId);
  const sortedSections = [...project.sections].sort((a, b) => a.order - b.order);
  const otherProjects = getVisibleProjects(sourceProjects)
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  const maturityIcon: Record<FeatureMaturity, typeof CheckCircle2> = {
    implemented: CheckCircle2,
    in_progress: Clock,
    planned: CircleDashed,
  };

  const maturityLabel: Record<FeatureMaturity, string> = {
    implemented: t.projects.maturityImplemented,
    in_progress: t.projects.maturityInProgress,
    planned: t.projects.maturityPlanned,
  };

  const maturityColor: Record<FeatureMaturity, string> = {
    implemented: 'var(--status-completed)',
    in_progress: 'var(--status-progress)',
    planned: 'var(--status-planned)',
  };

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        to={SITE_CONFIG.routes.projects}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t.projects.backToProjects}</span>
      </Link>

      {/* Case study header */}
      <header className="mt-6 border-b border-[var(--border-subtle)] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
            {t.projects.caseStudyLabel}
          </span>
          {category && <Badge variant="accent">{l(category.name)}</Badge>}
          <StatusBadge status={project.status} />
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {l(project.title)}
        </h1>

        {project.subtitle && (
          <p className="mt-2 text-lg font-medium text-[var(--text-secondary)]">
            {l(project.subtitle)}
          </p>
        )}

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          {l(project.description)}
        </p>

        {/* Metadata Strip */}
        <div className="mt-8 grid gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.projects.roleLabel}
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
              {l(project.role)}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.projects.ownershipLabel}
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
              {l(project.ownership)}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.projects.linksHeading}
            </p>
            <div className="mt-1.5">
              <ProjectLinksBar project={project} compact />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content + Sidebar */}
      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          {/* Real Cover Image (if available) OR Conceptual Diagram */}
          {project.coverImage ? (
            <figure className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <img
                src={project.coverImage}
                alt={l(project.title)}
                className="h-auto w-full object-cover"
              />
            </figure>
          ) : (
            project.conceptualDiagramKey && (
              <ConceptualDiagram
                diagramKey={project.conceptualDiagramKey}
                title={l(project.title)}
              />
            )
          )}

          {/* Contributions */}
          <section aria-labelledby="contributions-heading" className="surface-card rounded-xl p-6">
            <h2
              id="contributions-heading"
              className="text-lg font-bold text-[var(--text-primary)]"
            >
              {t.projects.contributionsLabel}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {ll(project.contribution).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Feature Maturity */}
          {project.features && project.features.length > 0 && (
            <section aria-labelledby="maturity-heading" className="surface-card rounded-xl p-6">
              <h2
                id="maturity-heading"
                className="text-lg font-bold text-[var(--text-primary)]"
              >
                {t.projects.featuresMaturityHeading}
              </h2>
              <ul className="mt-4 space-y-3">
                {project.features.map((feat, idx) => {
                  const Icon = maturityIcon[feat.maturity];
                  const color = maturityColor[feat.maturity];
                  return (
                    <li
                      key={idx}
                      className="flex flex-col justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-2.5">
                        <Icon
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color }}
                          aria-hidden="true"
                        />
                        <span className="text-sm text-[var(--text-primary)]">
                          {l(feat.title)}
                        </span>
                      </div>
                      <span
                        className="font-mono shrink-0 text-xs font-medium"
                        style={{ color }}
                      >
                        {maturityLabel[feat.maturity]}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Dynamic Case Study Sections */}
          {sortedSections.map((section) => (
            <section
              key={section.id}
              id={`section-${section.id}`}
              aria-labelledby={`heading-${section.id}`}
              className="scroll-mt-24 space-y-3"
            >
              <h2
                id={`heading-${section.id}`}
                className="text-xl font-bold text-[var(--text-primary)]"
              >
                {l(section.title)}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {l(section.content)}
              </p>
              {section.items && (
                <ul className="mt-3 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 text-sm text-[var(--text-secondary)]">
                  {ll(section.items).map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {sortedSections.length > 0 && (
            <nav
              aria-label={t.projects.tocHeading}
              className="surface-card rounded-xl p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t.projects.tocHeading}
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {sortedSections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#section-${sec.id}`}
                      className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      {l(sec.title)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="surface-card rounded-xl p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.projects.technologiesLabel}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.projects.areasLabel}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.areas.map((areaId) => {
                const area = getAreaById(areaId);
                return (
                  <Badge key={areaId} variant="default">
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    {area ? l(area.name) : areaId}
                  </Badge>
                );
              })}
            </div>
          </div>

          <div className="surface-card rounded-xl p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.projects.linksHeading}
            </p>
            <div className="mt-3">
              <ProjectLinksBar project={project} />
            </div>
            {project.repositoryVisibility === 'private' && (
              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.projects.privateRepoNote}</span>
              </p>
            )}
            {project.repositoryVisibility === 'unavailable' && (
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                {t.projects.unavailableRepoNote}
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* Other Projects */}
      {otherProjects.length > 0 && (
        <section className="mt-16 border-t border-[var(--border-subtle)] pt-10">
          <h2 className="mb-5 text-lg font-bold text-[var(--text-primary)]">
            {t.projects.relatedProjectsHeading}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {otherProjects.map((other) => (
              <Link
                key={other.id}
                to={getProjectDetailRoute(other.slug)}
                className="surface-card surface-card-interactive rounded-xl p-4"
              >
                <StatusBadge status={other.status} />
                <p className="mt-2 text-sm font-bold text-[var(--text-primary)]">
                  {l(other.title)}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                  {l(other.shortDescription)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
