// Tells TypeScript which text keys exist, so a misspelled t('…') key fails the type check. Add a line when a page gets its own text file.
import type common from './lib/i18n/locales/tr/common.json';
import type history from './lib/i18n/locales/tr/history.json';
import type home from './lib/i18n/locales/tr/home.json';
import type projects from './lib/i18n/locales/tr/projects.json';
import type sponsors from './lib/i18n/locales/tr/sponsors.json';
import type team from './lib/i18n/locales/tr/team.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: { common: typeof common; home: typeof home; projects: typeof projects; team: typeof team; history: typeof history; sponsors: typeof sponsors };
  }
}
