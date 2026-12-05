// One project page (/projects/<slug>). Unknown slug → "page not found".
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { useProject } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug = '' } = useParams();
  const { t } = useTranslation();
  const lang = useLang();
  const l = useLocalized();
  const { data: project, isPending, isError } = useProject(slug);
  useDocumentMeta(project ? l(project.titleTr, project.titleEn) : undefined);

  if (isPending) return <p role="status">{t('loading')}</p>;
  if (isError) return <p role="alert">{t('error')}</p>;
  if (!project) return <NotFound />;
  return (
    <article>
      <Link to={localizedPath(lang, '/projects')}>{t('pages.project.back')}</Link>
      <h1>{l(project.titleTr, project.titleEn)}</h1>
      <p>{l(project.summaryTr, project.summaryEn)}</p>
    </article>
  );
}
