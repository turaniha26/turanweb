// Picks the Turkish or English version of a content field (titleTr / titleEn) for the current language.
import { useTranslation } from 'react-i18next';

/** Picks the `_tr` / `_en` field of a content record for the active language. */
export function useLocalized() {
  const { i18n } = useTranslation();
  const en = i18n.language === 'en';
  return (tr: string | undefined, enText: string | undefined) => (en ? enText ?? tr : tr) ?? '';
}
