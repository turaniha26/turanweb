// Team page (/team): active members from content/team.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useTeam } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { PagePlan } from '../components/PagePlan';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { useBi } from '../lib/i18n/useBi';

export default function Team() {
  const b = useBi();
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
        { kind: 'image', label: b('GÖRSEL: toplu ekip fotoğrafı', 'IMAGE: group photo of the team'), ratio: '21 / 9', wide: true },
        { kind: 'text', label: b('BÖLÜM: Mekanik · üye fotoğrafı + ad + görev', 'SECTION: Mechanical · member photo + name + role') },
        { kind: 'text', label: b('BÖLÜM: Aviyonik ve elektronik · üye fotoğrafı + ad + görev', 'SECTION: Avionics and electronics · member photo + name + role') },
        { kind: 'text', label: b('BÖLÜM: Yazılım ve otonomi · üye fotoğrafı + ad + görev', 'SECTION: Software and autonomy · member photo + name + role') },
        { kind: 'text', label: b('BÖLÜM: Danışman öğretmen', 'SECTION: Advisor teacher') },
      ]}
      />
    </>
  );
}
