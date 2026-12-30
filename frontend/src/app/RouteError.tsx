// Shown inside the page frame when a page crashes or its code cannot be loaded. Tries one reload by itself first, then offers a button.
import { useEffect, useState } from 'react';
import { useRouteError } from 'react-router';
import { Container } from '../components/Container';
import { useT } from '../lib/i18n/useT';
import { canReload, reloadOnce } from '../lib/reloadOnce';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import styles from './RouteError.module.css';

export function RouteError() {
  const t = useT();
  const error = useRouteError();
  const [reloading] = useState(canReload);
  useDocumentMeta({ title: t('crash.title'), description: t('crash.text'), noindex: true });
  useEffect(() => {
    console.error(error);
    if (reloading) reloadOnce();
  }, [error, reloading]);
  if (reloading) return null;
  return (
    <Container>
      <h1>{t('crash.title')}</h1>
      <p>{t('crash.text')}</p>
      <button type="button" className={styles.reload} onClick={() => window.location.reload()}>{t('crash.reload')}</button>
    </Container>
  );
}
