// URL helpers: build links for the current language and the "same page in the other language" link.
import { useLocation } from 'react-router';
import { defaultLanguage, type Language } from '../lib/i18n';

/** The address decides the language: TR lives at /, EN at /en/. */
export function useLang(): Language {
  const { pathname } = useLocation();
  return /^\/en(\/|$)/i.test(pathname) ? 'en' : defaultLanguage;
}

/** localizedPath('en', 'team') → /en/team/. Always ends with "/": GitHub Pages redirects /team to /team/, so this is the final address. */
export function localizedPath(lang: Language, path: string) {
  const parts = path.split('/').filter(Boolean);
  if (lang !== defaultLanguage) parts.unshift(lang);
  return parts.length ? `/${parts.join('/')}/` : '/';
}

/** The same page in the given language. Our addresses are lower case; the router also accepts /EN/Team. */
export function switchLanguagePath(pathname: string, to: Language) {
  return localizedPath(to, pathname.toLowerCase().replace(/^\/en(?=\/|$)/, ''));
}
