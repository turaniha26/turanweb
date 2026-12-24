// Projects list page (/projects): every published project from content/projects, one ruled row each.
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { QueryState } from '../components/QueryState';
import { useProjects } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { useBi } from '../lib/i18n/useBi';
import styles from './Projects.module.css';

export default function Projects() {
  const b = useBi();
  const { t } = useTranslation();
  const lang = useLang();
  const l = useLocalized();
  const query = useProjects();
  useDocumentMeta(t('pages.projects.title'), t('pages.projects.description'));
  return (
    <>
      <h1>{t('pages.projects.title')}</h1>
      <p className={styles.intro}>
        {b('Yaptığımız hava araçları, atölye projelerimiz ve sıradaki hedeflerimiz.', 'The aircraft we have built, our workshop projects and what comes next.')}
      </p>
      <QueryState query={query}>
        {(items) => (
          <ul className={styles.list}>
            {items.map((p) => (
              <li key={p.slug} className={styles.row}>
                {p.coverImage ? <img className={styles.photo} src={p.coverImage} alt="" loading="lazy" decoding="async" /> : <span className={styles.photo} aria-hidden="true" />}
                <div className={styles.text}>
                  <h2 className={styles.name}>
                    <Link to={localizedPath(lang, `/projects/${p.slug}`)}>{l(p.titleTr, p.titleEn)}</Link>
                  </h2>
                  {p.status === 'concept' && <p className={styles.status}>{b('Planlanan', 'Planned')}</p>}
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
