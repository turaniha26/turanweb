// "Page not found" (404) page for any unknown address.
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';

export default function NotFound() {
  const { t } = useTranslation();
  const lang = useLang();
  useDocumentMeta(t('notFound.title'));
  return (
    <>
      <h1>{t('notFound.title')}</h1>
      <Link to={localizedPath(lang, '/')}>{t('notFound.back')}</Link>
    </>
  );
}
