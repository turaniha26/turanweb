// One project page (/projects/<slug>). Unknown slug → "page not found".
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { useProject } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { PagePlan } from '../components/PagePlan';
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
      {/* TODO(content): remove the plan when the detail content exists */}
      <PagePlan items={[
        { kind: 'image', label: 'GÖRSEL: büyük proje fotoğrafı', ratio: '16 / 9', wide: true },
        { kind: 'text', label: 'TABLO: teknik özellikler', note: 'kanat açıklığı, uçuş süresi, ağırlık, uçuş kontrolcüsü' },
        { kind: 'text', label: 'ZAMAN ÇİZELGESİ: yapım aşamaları' },
        { kind: 'image', label: 'GALERİ: 3–6 fotoğraf', wide: true },
        { kind: 'video', label: 'VİDEO: test uçuşu (varsa)', ratio: '16 / 9', wide: true },
      ]} />
    </article>
  );
}
