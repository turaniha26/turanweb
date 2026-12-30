// One project page (/projects/<slug>/): photo, summary, long text and specifications from content/projects, then a link to the next project. Unknown slug → "page not found".
import type { Project } from '@turan/shared';
import { Link, useParams } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { ArrowText } from '../components/ArrowText';
import { Specs } from '../components/Specs';
import { useProject, useProjects } from '../lib/data/hooks';
import { addTexts } from '../lib/i18n';
import en from '../lib/i18n/locales/en/projects.json';
import tr from '../lib/i18n/locales/tr/projects.json';
import { useLocalized } from '../lib/i18n/useLocalized';
import { useT } from '../lib/i18n/useT';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import NotFound from './NotFound';
import styles from './ProjectDetail.module.css';

addTexts('projects', { tr, en });

const LINK_NAMES = { youtube: 'YouTube', github: 'GitHub', pdf: 'PDF' } as const;

export default function ProjectDetail() {
  const c = useT();
  const { slug = '' } = useParams();
  const { data: project, isPending, isError } = useProject(slug);
  if (isPending) return <p role="status">{c('loading')}</p>;
  if (isError) return <p role="alert">{c('error')}</p>;
  return project ? <ProjectPage project={project} /> : <NotFound />;
}

function ProjectPage({ project: p }: { project: Project }) {
  const t = useT('projects');
  const c = useT();
  const l = useLocalized();
  const lang = useLang();
  const summary = l(p.summaryTr, p.summaryEn);
  const links = (['youtube', 'github', 'pdf'] as const).filter((k) => p.links[k]);
  const all = useProjects().data ?? [];
  const next = all[(all.findIndex((x) => x.slug === p.slug) + 1) % all.length];
  useDocumentMeta({ title: l(p.titleTr, p.titleEn), description: `${summary} ${t('ofClub')}` });
  return (
    <article>
      <p className={styles.back}><Link to={localizedPath(lang, 'projects')}><ArrowText text={t('back')} to="left" /></Link></p>
      <div className={p.coverImage ? styles.split : undefined}>
        {p.coverImage && <img className={styles.cover} src={p.coverImage} alt={l(p.coverAltTr, p.coverAltEn)} decoding="async" />}
        <div className={styles.text}>
          <h1>{l(p.titleTr, p.titleEn)}</h1>
          {p.status && <p className={styles.status}>{c(`status.${p.status}`)}</p>}
          <p className={styles.summary}>{summary}</p>
          {p.bodyTr && <p className={styles.body}>{l(p.bodyTr, p.bodyEn)}</p>}
          <Specs specs={p.year ? [...p.specs, { labelTr: 'Yıl', labelEn: 'Year', valueTr: `${p.year}`, valueEn: `${p.year}` }] : p.specs} />
          {links.length > 0 && (
            <ul className={styles.links}>
              {links.map((k) => <li key={k}><a href={p.links[k]} target="_blank" rel="noopener noreferrer"><ArrowText text={LINK_NAMES[k]} to="out" /></a></li>)}
            </ul>
          )}
          {/* TODO(content): measurements, build stages and more photos of each aircraft (GEREKEN-METINLER.md, GEREKEN-GORSELLER.md) */}
          {p.specs.length > 0 && <p className={styles.soon}>{t('soon')}</p>}
        </div>
      </div>
      {next && next.slug !== p.slug && (
        <Link className={styles.next} to={localizedPath(lang, `projects/${next.slug}`)}>
          <span className={styles.nextLabel}>{t('next')}</span> <span className={styles.nextName}><ArrowText text={l(next.titleTr, next.titleEn)} /></span>
        </Link>
      )}
    </article>
  );
}
