import { BookOpenCheck, ExternalLink, GraduationCap } from 'lucide-react';
import { useI18n } from '@/hooks/useI18n';
import { useSeo } from '@/hooks/useSeo';
import {
  getEducation,
  getExperiences,
  getPublications,
  getResearchLines,
} from '@/services/content/contentService';
import { ResearchLineCard } from '@/components/research/ResearchLineCard';
import { ExperienceList } from '@/components/experience/ExperienceList';
import { Badge } from '@/components/ui/Badge';

export function ResearchPage() {
  const { t, l, ll } = useI18n();
  const researchLines = getResearchLines();
  const experiences = getExperiences();
  const education = getEducation();
  const publications = getPublications();

  useSeo({
    title: `${t.research.title} | Portfólio`,
    description: t.research.subtitle,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl border-b border-[var(--border-subtle)] pb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {t.research.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {t.research.subtitle}
        </p>
      </header>

      {/* Research Lines */}
      <section className="mt-10" aria-labelledby="research-lines-heading">
        <h2 id="research-lines-heading" className="mb-6 text-xl font-bold text-[var(--text-primary)]">
          {t.research.linesHeading}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {researchLines.map((line) => (
            <ResearchLineCard key={line.id} line={line} />
          ))}
        </div>
      </section>

      {/* Experiences */}
      <section className="mt-14" aria-labelledby="research-exp-heading">
        <h2 id="research-exp-heading" className="mb-6 text-xl font-bold text-[var(--text-primary)]">
          {t.research.experiencesHeading}
        </h2>
        <ExperienceList experiences={experiences} />
      </section>

      {/* Education */}
      <section className="mt-14" aria-labelledby="research-edu-heading">
        <div className="mb-6 flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          <h2 id="research-edu-heading" className="text-xl font-bold text-[var(--text-primary)]">
            {t.research.educationHeading}
          </h2>
        </div>
        <div className="grid gap-4">
          {education.map((edu) => (
            <article key={edu.id} className="surface-card rounded-xl p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {l(edu.degree)}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">{l(edu.institution)}</p>
                </div>
                <Badge variant="accent">{l(edu.period)}</Badge>
              </div>
              <p className="mt-3 text-sm text-[var(--text-secondary)]">{l(edu.description)}</p>
              {edu.highlights && (
                <ul className="mt-3 space-y-1 text-xs text-[var(--text-muted)]">
                  {ll(edu.highlights).map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Publications */}
      <section className="mt-14" aria-labelledby="publications-heading">
        <div className="mb-6 flex items-center gap-2">
          <BookOpenCheck className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          <h2 id="publications-heading" className="text-xl font-bold text-[var(--text-primary)]">
            {t.research.publicationsHeading}
          </h2>
        </div>

        {publications.length > 0 ? (
          <div className="space-y-4">
            {publications.map((pub) => (
              <article key={pub.id} className="surface-card rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="accent">{pub.type}</Badge>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{pub.date}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                  {l(pub.title)}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {pub.authors.join(', ')} · {l(pub.venue)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {l(pub.summary)}
                </p>
                {pub.doiOrUrl && (
                  <a
                    href={pub.doiOrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)]"
                  >
                    <span>DOI / URL</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="surface-card rounded-xl p-8">
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              {t.research.emptyPublicationsTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {t.research.emptyPublicationsDescription}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
