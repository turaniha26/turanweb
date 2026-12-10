// Projects list page (/projects): every published project from content/projects.
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { QueryState } from '../components/QueryState';
import { useProjects } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { PagePlan } from '../components/PagePlan';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { useBi } from '../lib/i18n/useBi';
import { BlueprintDraw } from '../experiments/BlueprintDraw';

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
      {/* TODO(content): remove the plan when this page's content exists */}
      <PagePlan
        items={[
        { kind: 'text', label: b('Projeler sayfası giriş cümlesi', 'Projects page intro sentence'), wide: true },
        { kind: 'image', label: b('Proje kartı: fotoğraf', 'Project card: photo'), ratio: '4 / 3' },
        { kind: 'text', label: b('Proje kartı: ad · durum (fikir / prototip / uçtu) · yarışma ve yıl · özellik etiketleri', 'Project card: name · status (concept / prototype / flown) · competition and year · spec tags') },
        { kind: 'text', label: b('Filtre: duruma göre süzme (içerik 4+ proje olunca)', 'Filter: by status (once there are 4+ projects)'), wide: true },
      ]}
      />
      <BlueprintDraw />{/* EXPERIMENT: delete this line and its import to remove */}
    </>
  );
}
