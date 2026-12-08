// Inline two-language text for temporary layout labels: b('Türkçe', 'English') returns the one for the current language.
import { useLang } from '../../app/paths';

export function useBi() {
  const lang = useLang();
  return (tr: string, en: string) => (lang === 'en' ? en : tr);
}
