// Projects list page (/projects/): every published project from content/projects, one ruled row each.
import { Link } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { ArrowText } from '../components/ArrowText';
import { QueryState } from '../components/QueryState';
import { useProjects } from '../lib/data/hooks';
import { addTexts } from '../lib/i18n';
import en from '../lib/i18n/locales/en/projects.json';
import tr from '../lib/i18n/locales/tr/projects.json';
import { useLocalized } from '../lib/i18n/useLocalized';
import { useT } from '../lib/i18n/useT';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import styles from './Projects.module.css';

addTexts('projects', { tr, en });

export default function Projects() {
  const t = useT('projects');
  const c = useT();
  const lang = useLang();
  const l = useLocalized();
  const query = useProjects();
  useDocumentMeta({ title: t('title'), description: t('description') });
  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('intro')}</p>
      <QueryState query={query}>
        {(items) => (
          <ul className={styles.list}>
            {items.map((p) => (
              <li key={p.slug} className={styles.row}>
                {p.coverImage
                  ? <img className={styles.photo} src={p.coverImage} alt="" loading="lazy" decoding="async" />
                  : <p className={styles.status}>{c(p.status ? `status.${p.status}` : 'photoSoon')}</p>}
                <div className={styles.text}>
                  <h2 className={styles.name}>
                    <Link to={localizedPath(lang, `projects/${p.slug}`)}><ArrowText text={l(p.titleTr, p.titleEn)} /></Link>
                  </h2>
                  {p.status && p.coverImage && <p className={styles.status}>{c(`status.${p.status}`)}</p>}
                  <p className={styles.summary}>{l(p.summaryTr, p.summaryEn)}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </QueryState>
    </>
  );
}
