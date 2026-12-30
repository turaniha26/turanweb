// Picks the Turkish or English version of a content field (titleTr / titleEn) for the current language.
import { useLang } from '../../app/paths';

/** Falls back to Turkish when the English field is missing. */
export function useLocalized() {
  const lang = useLang();
  return (tr: string | undefined, en: string | undefined) => (lang === 'en' ? en ?? tr : tr) ?? '';
}
