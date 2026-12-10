// Sponsors page (/sponsors): sponsors from content/sponsors.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useSponsors } from '../lib/data/hooks';
import { PagePlan } from '../components/PagePlan';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { useBi } from '../lib/i18n/useBi';
import { LiveryStickers } from '../experiments/LiveryStickers';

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
        { kind: 'text', label: b('Destekçilere teşekkür cümlesi', 'Thank-you line for supporters'), wide: true },
        { kind: 'image', label: b('Logolar: seviyeye göre (platin / altın / gümüş / destekçi)', 'Logos: by tier (platinum / gold / silver / supporter)'), wide: true },
        { kind: 'text', label: b('Neden bize destek olmalı', 'Why support us'), note: b('gerçek kazanımlar, uydurma rakam yok', 'real outcomes, no invented numbers') },
        { kind: 'text', label: b('Çağrı: sponsor ol · iletişim / sunum dosyası', 'Call: become a sponsor · contact / deck') },
      ]}
      />
      <LiveryStickers />{/* EXPERIMENT: delete this line and its import to remove */}
    </>
  );
}
