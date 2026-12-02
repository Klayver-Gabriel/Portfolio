import { useState } from 'react';
import { Briefcase, Check, Copy, ExternalLink, FileText, GitBranch, Globe, Mail } from 'lucide-react';
import type { ContactLink } from '@/domain/types/portfolio';
import { useI18n } from '@/hooks/useI18n';
import { useSeo } from '@/hooks/useSeo';
import { getProfile } from '@/services/content/contentService';
import { Badge } from '@/components/ui/Badge';

const PLATFORM_ICONS: Record<ContactLink['platform'], typeof Mail> = {
  github: GitBranch,
  linkedin: Briefcase,
  email: Mail,
  resume: FileText,
  lattes: FileText,
  orcid: Globe,
  website: Globe,
};

export function ContactPage() {
  const { t, l } = useI18n();
  const profile = getProfile();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useSeo({
    title: `${t.contact.title} | Portfólio`,
    description: t.contact.subtitle,
  });

  const visibleContacts = profile.contacts.filter((c) => c.visible);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard unavailable in test/restricted context
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[var(--border-subtle)] pb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {t.contact.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {t.contact.subtitle}
        </p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {visibleContacts.map((contact) => {
          const Icon = PLATFORM_ICONS[contact.platform] ?? Globe;
          const isEmail = contact.platform === 'email';
          const isConfigured = Boolean(contact.url || contact.value);

          return (
            <article key={contact.id} className="surface-card flex flex-col justify-between rounded-xl p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="text-base font-bold text-[var(--text-primary)]">
                      {l(contact.label)}
                    </h2>
                  </div>

                  {!isConfigured && (
                    <Badge variant="muted">{t.contact.pendingBadge}</Badge>
                  )}
                </div>

                {isConfigured ? (
                  <p className="font-mono mt-4 break-all text-sm text-[var(--text-secondary)]">
                    {contact.value ?? contact.url}
                  </p>
                ) : (
                  <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    {contact.pendingNote ? l(contact.pendingNote) : t.contact.pendingDescription}
                  </p>
                )}
              </div>

              {isConfigured && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {isEmail && contact.value ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleCopy(contact.id, contact.value!)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
                      >
                        {copiedId === contact.id ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.contact.emailCopied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.contact.copyEmail}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.value)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                      >
                        <span>{t.contact.openGmail}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <a
                        href={`mailto:${contact.value}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.contact.openEmailClient}</span>
                      </a>
                    </>
                  ) : (
                    contact.url && (
                      <a
                        href={contact.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-slate-950"
                      >
                        <span>{t.contact.openLink}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Working Languages */}
      <section className="surface-card mt-10 rounded-xl p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {t.contact.languagesNote}
        </h2>
        <div className="mt-4 flex flex-wrap gap-4">
          {profile.spokenLanguages.map((lang) => (
            <div
              key={lang.name['pt-BR']}
              className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-sm"
            >
              <span className="font-semibold text-[var(--text-primary)]">{l(lang.name)}</span>
              <span className="font-mono text-xs text-[var(--accent-primary)]">
                {l(lang.level)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
