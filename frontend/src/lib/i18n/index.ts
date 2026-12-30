// Translation setup. Texts live in locales/tr and locales/en: common.json for the page frame and one file per page. The address decides the language (useT.ts); Turkish is the default.
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en/common.json';
import tr from './locales/tr/common.json';

export const languages = ['tr', 'en'] as const;
export type Language = (typeof languages)[number];
export const defaultLanguage: Language = 'tr';

void i18n.use(initReactI18next).init({
  // satisfies: every Turkish text must exist in English too, or the type check fails
  resources: { tr: { common: tr }, en: { common: en satisfies typeof tr } },
  lng: defaultLanguage,
  fallbackLng: defaultLanguage,
  defaultNS: 'common',
  interpolation: { escapeValue: false },
});

/** Adds the texts of one page. Called by the page itself, so the visitor only downloads the texts of pages they open. */
export function addTexts<T extends object>(page: string, texts: { tr: T; en: NoInfer<T> }) {
  for (const lang of languages) i18n.addResourceBundle(lang, page, texts[lang]);
}
