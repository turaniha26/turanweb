// URL helpers: build links for the current language and the "same page in the other language" link.
import { useLocation } from 'react-router';
import { defaultLanguage, type Language } from '../lib/i18n';

/** TR lives at /, EN at /en. */
export function useLang(): Language {
  const { pathname } = useLocation();
  return /^\/en(\/|$)/.test(pathname) ? 'en' : defaultLanguage;
}

export function localizedPath(lang: Language, path: string) {
  const clean = path === '/' ? '' : path;
  return lang === defaultLanguage ? clean || '/' : `/${lang}${clean}`;
}

/** Same page in the other language. */
export function switchLanguagePath(pathname: string, to: Language) {
  const bare = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return localizedPath(to, bare);
}
