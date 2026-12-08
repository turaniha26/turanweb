// Projects list page (/projects): every published project from content/projects.
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { QueryState } from '../components/QueryState';
import { useProjects } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';

export default function Projects() {
  const { t } = useTranslation();
  const lang = useLang();
  const l = useLocalized();
  const query = useProjects();
  useDocumentMeta(t('pages.projects.title'));
  return (
    <>
      <h1>{t('pages.projects.title')}</h1>
      <QueryState query={query}>
        {(items) => (
          <ul>
            {items.map((p) => (
              <li key={p.slug}>
                <Link to={localizedPath(lang, `/projects/${p.slug}`)}>{l(p.titleTr, p.titleEn)}</Link> ({p.year})
              </li>
            ))}
          </ul>
        )}
      </QueryState>
    </>
  );
}
