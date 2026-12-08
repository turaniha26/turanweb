// Projects list page (/projects): every published project from content/projects.
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { QueryState } from '../components/QueryState';
import { useProjects } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { PagePlan } from '../components/PagePlan';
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
      {/* TODO(content): remove the plan when this page's content exists */}
      <PagePlan
        items={[
        { kind: 'text', label: 'METİN: projeler sayfası giriş cümlesi', wide: true },
        { kind: 'image', label: 'PROJE KARTI: fotoğraf', ratio: '4 / 3' },
        { kind: 'text', label: 'PROJE KARTI: ad · durum (fikir / prototip / uçtu) · yarışma ve yıl · özellik etiketleri' },
        { kind: 'text', label: 'FİLTRE: duruma göre süzme (içerik 4+ proje olunca)', wide: true },
      ]}
      />
    </>
  );
}
