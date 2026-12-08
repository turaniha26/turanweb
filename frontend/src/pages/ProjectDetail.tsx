// One project page (/projects/<slug>). Unknown slug → "page not found".
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { useProject } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { PagePlan } from '../components/PagePlan';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import NotFound from './NotFound';
import { useBi } from '../lib/i18n/useBi';

export default function ProjectDetail() {
  const b = useBi();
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
        { kind: 'image', label: b('GÖRSEL: büyük proje fotoğrafı', 'IMAGE: large project photo'), ratio: '16 / 9', wide: true },
        { kind: 'text', label: b('TABLO: teknik özellikler', 'TABLE: specifications'), note: b('kanat açıklığı, uçuş süresi, ağırlık, uçuş kontrolcüsü', 'wingspan, endurance, weight, flight controller') },
        { kind: 'text', label: b('ZAMAN ÇİZELGESİ: yapım aşamaları', 'TIMELINE: build stages') },
        { kind: 'image', label: b('GALERİ: 3–6 fotoğraf', 'GALLERY: 3–6 photos'), wide: true },
        { kind: 'video', label: b('VİDEO: test uçuşu (varsa)', 'VIDEO: test flight (if any)'), ratio: '16 / 9', wide: true },
      ]} />
    </article>
  );
}
