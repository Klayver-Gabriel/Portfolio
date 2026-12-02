import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, FileText, FlaskConical, Mail, ShieldCheck } from 'lucide-react';
import type { Project } from '@/domain/types/portfolio';
import { SITE_CONFIG } from '@/config/site';
import { useI18n } from '@/hooks/useI18n';
import { useSeo } from '@/hooks/useSeo';
import {
  getProfile,
  getResearchLines,
} from '@/services/content/contentService';
import { getFeaturedProjects } from '@/services/projects/projectService';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechNodeBackground } from '@/components/ui/TechNodeBackground';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { SkillExplorer } from '@/components/skills/SkillExplorer';
import { ResearchLineCard } from '@/components/research/ResearchLineCard';

interface HomePageProps {
  sourceProjects?: Project[];
}

export function HomePage({ sourceProjects }: HomePageProps) {
  const { t, l, ll } = useI18n();
  const profile = getProfile();
  const featuredProjects = getFeaturedProjects(sourceProjects);
  const researchLines = getResearchLines().slice(0, 2);

  const githubContact = profile.contacts.find((c) => c.platform === 'github' && c.visible);
  const linkedinContact = profile.contacts.find((c) => c.platform === 'linkedin' && c.visible);
  const resumeContact = profile.contacts.find((c) => c.platform === 'resume' && c.visible);

  useSeo({
    title: profile.isNamePending
      ? `Portfólio | ${l(profile.degree)} · IFCE`
      : `${profile.displayName} | ${l(profile.degree)}`,
    description: l(profile.positioning),
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] tech-grid-bg">
        <TechNodeBackground />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono inline-flex items-center gap-2 rounded-full border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3.5 py-1 text-xs font-medium text-[var(--accent-primary)]">
              {t.home.eyebrow}
            </p>

            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
              {profile.avatarUrl && (
                <img
                  src={profile.avatarUrl}
                  alt={profile.displayName}
                  className="h-20 w-20 shrink-0 rounded-2xl border border-[var(--border-strong)] object-cover shadow-md sm:h-24 sm:w-24"
                />
              )}
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                  {profile.displayName}
                </h1>
                <p className="mt-2 text-base font-semibold text-[var(--accent-primary)] sm:text-lg">
                  {l(profile.roleTitle)}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {l(profile.positioning)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={SITE_CONFIG.routes.projects}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
              >
                <span>{t.home.exploreProjects}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to={SITE_CONFIG.routes.contact}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.home.contactCta}</span>
              </Link>

              {githubContact?.url && (
                <a
                  href={githubContact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  GitHub
                </a>
              )}

              {linkedinContact?.url && (
                <a
                  href={linkedinContact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  LinkedIn
                </a>
              )}

              {resumeContact?.url && (
                <a
                  href={resumeContact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <FileText className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{l(resumeContact.label)}</span>
                </a>
              )}
            </div>

            {/* 3 Core Pillars */}
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 p-4 backdrop-blur-sm">
                <FlaskConical className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                  {l({ 'pt-BR': 'Pesquisa Aplicada', en: 'Applied Research' })}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {l({
                    'pt-BR': 'Investigação de algoritmos, comparação de abordagens e rigor experimental.',
                    en: 'Algorithm investigation, comparative evaluation, and experimental rigor.',
                  })}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 p-4 backdrop-blur-sm">
                <Compass className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                  {l({ 'pt-BR': 'Engenharia de Software', en: 'Software Engineering' })}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {l({
                    'pt-BR': 'Arquitetura modular, APIs assíncronas, modelagem de domínio e persistência.',
                    en: 'Modular architecture, async APIs, domain modeling, and persistence.',
                  })}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/85 p-4 backdrop-blur-sm">
                <Cpu className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                  {l({ 'pt-BR': 'IA & Visão Computacional', en: 'AI & Computer Vision' })}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {l({
                    'pt-BR': 'Deep Learning, segmentação médica, análise de contornos e embeddings.',
                    en: 'Deep Learning, medical segmentation, contour analysis, and embeddings.',
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="featured-projects-heading">
        <SectionHeading
          id="featured-projects-heading"
          eyebrow="01 · Portfolio"
          title={t.home.featuredHeading}
          subtitle={t.home.featuredSubheading}
          action={
            <Link
              to={SITE_CONFIG.routes.projects}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)]"
            >
              <span>{t.home.viewAllProjects}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className={index === 0 && project.projectType === 'personal' ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>

      {/* About Summary */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20" aria-labelledby="about-summary-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="about-summary-heading"
            eyebrow="02 · Profile"
            title={t.home.aboutHeading}
            action={
              <Link
                to={SITE_CONFIG.routes.about}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)]"
              >
                <span>{t.home.aboutMore}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="surface-card rounded-xl p-6 lg:col-span-2">
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {l(profile.aboutShort)}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {ll(profile.interests).map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-xl p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{l({ 'pt-BR': 'Princípio de Trabalho', en: 'Engineering Mindset' })}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {l(profile.mindset)}
              </p>
              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {t.about.languagesHeading}
                </p>
                <ul className="mt-2 space-y-1 text-xs text-[var(--text-secondary)]">
                  {profile.spokenLanguages.map((lang) => (
                    <li key={lang.name['pt-BR']} className="flex justify-between">
                      <span>{l(lang.name)}</span>
                      <span className="font-mono text-[var(--text-muted)]">{l(lang.level)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="skills-heading">
        <SectionHeading
          id="skills-heading"
          eyebrow="03 · Stack"
          title={t.home.skillsHeading}
          subtitle={t.home.skillsSubheading}
        />
        <SkillExplorer sourceProjects={sourceProjects} />
      </section>

      {/* Research & R&D */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20" aria-labelledby="research-summary-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="research-summary-heading"
            eyebrow="04 · R&D"
            title={t.home.researchHeading}
            subtitle={t.home.researchSubheading}
            action={
              <Link
                to={SITE_CONFIG.routes.research}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)]"
              >
                <span>{t.home.viewResearchPage}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid gap-6 md:grid-cols-2">
            {researchLines.map((line) => (
              <ResearchLineCard key={line.id} line={line} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="contact-cta-heading">
        <div className="surface-card flex flex-col items-start justify-between gap-6 rounded-2xl p-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2
              id="contact-cta-heading"
              className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
            >
              {t.home.contactHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.home.contactSubheading}
            </p>
          </div>
          <Link
            to={SITE_CONFIG.routes.contact}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{t.home.openContactPage}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
