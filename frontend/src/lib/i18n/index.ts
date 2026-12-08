// Translation setup: loads the TR and EN text files and makes Turkish the default language.
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enCommon from './locales/en/common.json';
import trCommon from './locales/tr/common.json';

export const languages = ['tr', 'en'] as const;
export type Language = (typeof languages)[number];
export const defaultLanguage: Language = 'tr';
export const isLanguage = (v: string | undefined): v is Language => languages.includes(v as Language);

void i18n.use(initReactI18next).init({
  resources: { tr: { common: trCommon }, en: { common: enCommon } },
  lng: defaultLanguage,
  fallbackLng: defaultLanguage,
  defaultNS: 'common',
  interpolation: { escapeValue: false },
});

export default i18n;
