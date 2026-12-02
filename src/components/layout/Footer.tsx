import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '@/config/site';
import { useI18n } from '@/hooks/useI18n';
import { getProfile } from '@/services/content/contentService';

export function Footer() {
  const { t, l, ll } = useI18n();
  const profile = getProfile();
  const interests = ll(profile.interests).slice(0, 4);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              {profile.isNamePending ? SITE_CONFIG.brandShort : profile.displayName}
            </p>
            <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
              {l(profile.roleTitle)}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              {l(profile.institution)}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              {t.footer.navigation}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to={SITE_CONFIG.routes.home} className="hover:text-[var(--accent-primary)]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to={SITE_CONFIG.routes.about} className="hover:text-[var(--accent-primary)]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to={SITE_CONFIG.routes.projects} className="hover:text-[var(--accent-primary)]">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link to={SITE_CONFIG.routes.research} className="hover:text-[var(--accent-primary)]">
                  {t.nav.research}
                </Link>
              </li>
              <li>
                <Link to={SITE_CONFIG.routes.contact} className="hover:text-[var(--accent-primary)]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              {t.footer.focusAreas}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              {interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>{t.footer.architectureNote}</p>
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
