// Sponsors page (/sponsors): sponsors from content/sponsors.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useSponsors } from '../lib/data/hooks';
import { PagePlan } from '../components/PagePlan';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { useBi } from '../lib/i18n/useBi';

// Sponsors are real; the team adds them to content/sponsors when ready.
export default function Sponsors() {
  const b = useBi();
  const { t } = useTranslation();
  const query = useSponsors();
  useDocumentMeta(t('pages.sponsors.title'), t('pages.sponsors.description'));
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
        { kind: 'text', label: b('METİN: destekçilere teşekkür cümlesi', 'TEXT: thank-you line for supporters'), wide: true },
        { kind: 'image', label: b('LOGOLAR: seviyeye göre (platin / altın / gümüş / destekçi)', 'LOGOS: by tier (platinum / gold / silver / supporter)'), wide: true },
        { kind: 'text', label: b('METİN: neden bize destek olmalı', 'TEXT: why support us'), note: b('gerçek kazanımlar, uydurma rakam yok', 'real outcomes, no invented numbers') },
        { kind: 'text', label: b('ÇAĞRI: sponsor ol · iletişim / sunum dosyası', 'CALL: become a sponsor · contact / deck') },
      ]}
      />
    </>
  );
}
