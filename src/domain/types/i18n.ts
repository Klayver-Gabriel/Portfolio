export type DefaultLocale = 'pt-BR';
export type BuiltInLocale = 'pt-BR' | 'en';
export type LocaleCode = BuiltInLocale | (string & {});

export const DEFAULT_LOCALE: DefaultLocale = 'pt-BR';

export interface LocaleDescriptor {
  code: LocaleCode;
  label: string;
  shortLabel: string;
  htmlLang: string;
}

export interface LocalizedText {
  'pt-BR': string;
  en: string;
  [locale: string]: string;
}

export interface LocalizedList {
  'pt-BR': string[];
  en: string[];
  [locale: string]: string[];
}
