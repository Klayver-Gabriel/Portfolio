import { GraduationCap, Target, Compass, Languages } from 'lucide-react';
import { useI18n } from '@/hooks/useI18n';
import { useSeo } from '@/hooks/useSeo';
import {
  getEducation,
  getExperiences,
  getProfile,
  getResearchLines,
} from '@/services/content/contentService';
import { ExperienceList } from '@/components/experience/ExperienceList';
import { ResearchLineCard } from '@/components/research/ResearchLineCard';
import { Badge } from '@/components/ui/Badge';

export function AboutPage() {
  const { t, l, ll } = useI18n();
  const profile = getProfile();
  const education = getEducation();
  const experiences = getExperiences();
  const researchLines = getResearchLines();

  useSeo({
    title: `${t.about.title} | ${l(profile.degree)}`,
    description: t.about.subtitle,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 sm:flex-row sm:items-center">
        {profile.avatarUrl && (
          <img
            src={profile.avatarUrl}
            alt={profile.displayName}
            className="h-24 w-24 shrink-0 rounded-2xl border border-[var(--border-strong)] object-cover shadow-md sm:h-28 sm:w-28"
          />
        )}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]">
            {l(profile.institution)}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {t.about.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {t.about.subtitle}
          </p>
        </div>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <section className="space-y-4 lg:col-span-2" aria-labelledby="about-presentation">
          <h2
            id="about-presentation"
            className="text-xl font-bold text-[var(--text-primary)]"
          >
            {t.about.presentationHeading}
          </h2>
          <div className="surface-card space-y-4 rounded-xl p-6">
            {ll(profile.aboutExtended).map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
              >
                {paragraph}
              </p>
            ))}
            <blockquote className="border-l-2 border-[var(--accent-primary)] pl-4 text-sm italic text-[var(--text-primary)]">
              {l(profile.mindset)}
            </blockquote>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="surface-card rounded-xl p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <Compass className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2>{t.about.interestsHeading}</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {ll(profile.interests).map((interest) => (
                <Badge key={interest} variant="default">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-xl p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <Languages className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
              <h2>{t.about.languagesHeading}</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {profile.spokenLanguages.map((lang) => (
                <li
                  key={lang.name['pt-BR']}
                  className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2 last:border-none last:pb-0"
                >
                  <span className="font-medium text-[var(--text-primary)]">{l(lang.name)}</span>
                  <span className="font-mono text-xs text-[var(--accent-primary)]">
                    {l(lang.level)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* Education */}
      <section className="mt-14" aria-labelledby="about-education">
        <div className="mb-6 flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          <h2 id="about-education" className="text-xl font-bold text-[var(--text-primary)]">
            {t.about.educationHeading}
          </h2>
        </div>
        <div className="grid gap-6">
          {education.map((edu) => (
            <article key={edu.id} className="surface-card rounded-xl p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {l(edu.degree)}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">{l(edu.institution)}</p>
                </div>
                <Badge variant="accent">{l(edu.period)}</Badge>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {l(edu.description)}
              </p>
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

      {/* Research */}
      <section className="mt-14" aria-labelledby="about-research">
        <h2 id="about-research" className="mb-6 text-xl font-bold text-[var(--text-primary)]">
          {t.about.researchHeading}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {researchLines.map((line) => (
            <ResearchLineCard key={line.id} line={line} />
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-14" aria-labelledby="about-experience">
        <h2 id="about-experience" className="mb-6 text-xl font-bold text-[var(--text-primary)]">
          {t.about.experienceHeading}
        </h2>
        <ExperienceList experiences={experiences} />
      </section>

      {/* Goals */}
      <section className="mt-14" aria-labelledby="about-goals">
        <div className="mb-6 flex items-center gap-2">
          <Target className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
          <h2 id="about-goals" className="text-xl font-bold text-[var(--text-primary)]">
            {t.about.goalsHeading}
          </h2>
        </div>
        <div className="surface-card rounded-xl p-6">
          <ul className="grid gap-3 sm:grid-cols-2">
            {ll(profile.goals).map((goal, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
