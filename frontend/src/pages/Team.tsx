// Team page (/team): active members from content/team.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useTeam } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { PagePlan } from '../components/PagePlan';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';

export default function Team() {
  const { t } = useTranslation();
  const l = useLocalized();
  const query = useTeam();
  useDocumentMeta(t('pages.team.title'));
  return (
    <>
      <h1>{t('pages.team.title')}</h1>
      <QueryState query={query}>
        {(items) => (
          <ul>
            {items.map((m) => (
              <li key={m.slug}>{m.name}, {l(m.roleTr, m.roleEn)}</li>
            ))}
          </ul>
        )}
      </QueryState>
      {/* TODO(content): remove the plan when this page's content exists */}
      <PagePlan
        items={[
        { kind: 'image', label: 'GÖRSEL: toplu ekip fotoğrafı', ratio: '21 / 9', wide: true },
        { kind: 'text', label: 'BÖLÜM: Mekanik · üye fotoğrafı + ad + görev' },
        { kind: 'text', label: 'BÖLÜM: Aviyonik ve elektronik · üye fotoğrafı + ad + görev' },
        { kind: 'text', label: 'BÖLÜM: Yazılım ve otonomi · üye fotoğrafı + ad + görev' },
        { kind: 'text', label: 'BÖLÜM: Danışman öğretmen' },
        { kind: 'text', label: 'ÇAĞRI: takıma katılma başvurusu', wide: true },
      ]}
      />
    </>
  );
}
