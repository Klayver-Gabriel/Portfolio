import type { LocaleCode, LocaleDescriptor } from '@/domain/types/i18n';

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
    about: '/sobre',
    projects: '/projetos',
    projectDetail: '/projetos/:slug',
    research: '/pesquisa',
    contact: '/contato',
  },
};

export function isSupportedLocale(value: string | null | undefined): value is LocaleCode {
  return SUPPORTED_LOCALES.some((locale) => locale.code === value);
}
