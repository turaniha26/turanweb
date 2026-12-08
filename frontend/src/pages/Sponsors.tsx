// Sponsors page (/sponsors): sponsors from content/sponsors.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useSponsors } from '../lib/data/hooks';
import { PagePlan } from '../components/PagePlan';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';

// Sponsors are real; the team adds them to content/sponsors when ready.
export default function Sponsors() {
  const { t } = useTranslation();
  const query = useSponsors();
  useDocumentMeta(t('pages.sponsors.title'));
  return (
    <>
      <h1>{t('pages.sponsors.title')}</h1>
      <QueryState query={query}>
        {(items) => (
          <ul>
            {items.map((s) => (
              <li key={s.id}>{s.url ? <a href={s.url} rel="noopener noreferrer">{s.name}</a> : s.name}</li>
            ))}
          </ul>
        )}
      </QueryState>
      {/* TODO(content): remove the plan when this page's content exists */}
      <PagePlan
        items={[
        { kind: 'text', label: 'METİN: destekçilere teşekkür cümlesi', wide: true },
        { kind: 'image', label: 'LOGOLAR: seviyeye göre (platin / altın / gümüş / destekçi)', wide: true },
        { kind: 'text', label: 'METİN: neden bize destek olmalı', note: 'gerçek kazanımlar, uydurma rakam yok' },
        { kind: 'text', label: 'ÇAĞRI: sponsor ol · iletişim / sunum dosyası' },
      ]}
      />
    </>
  );
}
