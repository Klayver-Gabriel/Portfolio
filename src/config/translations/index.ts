import { DEFAULT_LOCALE, type LocaleCode, type LocalizedList, type LocalizedText } from '@/domain/types/i18n';
import { ptBR, type TranslationDictionary } from './pt-BR';
import { en } from './en';

const TRANSLATIONS: Record<string, TranslationDictionary> = {
  'pt-BR': ptBR,
  en,
};

export function getDictionary(locale: LocaleCode): TranslationDictionary {
  return TRANSLATIONS[locale] ?? TRANSLATIONS[DEFAULT_LOCALE]!;
}

export function resolveLocalizedText(
  value: LocalizedText | undefined,
  locale: LocaleCode,
): string {
  if (!value) return '';
  return value[locale] ?? value[DEFAULT_LOCALE] ?? value.en ?? '';
}

export function resolveLocalizedList(
  value: LocalizedList | undefined,
  locale: LocaleCode,
): string[] {
  if (!value) return [];
  return value[locale] ?? value[DEFAULT_LOCALE] ?? value.en ?? [];
}
