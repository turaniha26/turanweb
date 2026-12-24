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
import styles from './ProjectDetail.module.css';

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
      {project.coverImage && <img className={styles.cover} src={project.coverImage} alt="" />}
      {project.bodyTr && <p>{l(project.bodyTr, project.bodyEn ?? project.bodyTr)}</p>}
      {/* TODO(content): remove the plan when the detail content exists */}
      <PagePlan items={[
        ...(project.coverImage ? [] : [{ kind: 'image' as const, label: b('Büyük proje fotoğrafı', 'Large project photo'), ratio: '16 / 9', wide: true }]),
        { kind: 'text', label: b('Tablo: teknik özellikler', 'Table: specifications'), note: b('kanat açıklığı, uçuş süresi, ağırlık, uçuş kontrolcüsü', 'wingspan, endurance, weight, flight controller') },
        { kind: 'text', label: b('Zaman çizelgesi: yapım aşamaları', 'Timeline: build stages') },
        { kind: 'image', label: b('Galeri: 3–6 fotoğraf', 'Gallery: 3–6 photos'), wide: true },
        { kind: 'video', label: b('Test uçuşu (varsa)', 'Test flight (if any)'), ratio: '16 / 9', wide: true },
      ]} />
    </article>
  );
}
