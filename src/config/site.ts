import type { LocaleCode, LocaleDescriptor } from '@/domain/types/i18n';
import { encodeRoute } from '@/utils/routeCrypto';

export const SUPPORTED_LOCALES: LocaleDescriptor[] = [
  {
    code: 'pt-BR',
    label: 'Português (BR)',
    shortLabel: 'PT',
    htmlLang: 'pt-BR',
  },
  {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
  },
];

export const SITE_CONFIG = {
  brandShort: 'CS · IA · P&D',
  defaultTheme: 'dark' as const,
  routes: {
    home: '/',
    about: encodeRoute('/sobre'),
    projects: encodeRoute('/projetos'),
    opaquePattern: '/r/:token',
    research: encodeRoute('/pesquisa'),
    contact: encodeRoute('/contato'),
  },
};

export function getProjectDetailRoute(slug: string): string {
  return encodeRoute(`/projetos/${slug}`);
}

export function getProjectsFilteredRoute(params: { tech?: string; category?: string }): string {
  const search = new URLSearchParams();
  if (params.tech) search.set('tech', params.tech);
  if (params.category) search.set('category', params.category);
  const qs = search.toString();
  return qs ? `${SITE_CONFIG.routes.projects}?${qs}` : SITE_CONFIG.routes.projects;
}

export function isSupportedLocale(value: string | null | undefined): value is LocaleCode {
  return SUPPORTED_LOCALES.some((locale) => locale.code === value);
}
