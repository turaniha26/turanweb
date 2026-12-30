// "Page not found" (404) page for any unknown address. Offers the ways back into the site.
import { Link } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { ArrowText } from '../components/ArrowText';
import { useT } from '../lib/i18n/useT';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import styles from './NotFound.module.css';

export default function NotFound() {
  const t = useT();
  const lang = useLang();
  useDocumentMeta({ title: t('notFound.title'), description: t('notFound.text'), noindex: true });
  return (
    <>
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.text')}</p>
      <Link className={styles.back} to={localizedPath(lang, '')}><ArrowText text={t('notFound.back')} /></Link>
    </>
  );
}
