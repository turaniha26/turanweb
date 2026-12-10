// History page (/history): dated milestones from content/history, oldest first.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useHistory } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { PagePlan } from '../components/PagePlan';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { useBi } from '../lib/i18n/useBi';
import { Takeoff } from '../experiments/Takeoff';

export default function History() {
  const b = useBi();
  const { t, i18n } = useTranslation();
  const l = useLocalized();
  const query = useHistory();
  useDocumentMeta(t('pages.history.title'), t('pages.history.description'));
  const fmt = new Intl.DateTimeFormat(i18n.language, { dateStyle: 'long' });
  return (
    <>
      <h1>{t('pages.history.title')}</h1>
      <QueryState query={query}>
        {(items) => (
          <ol>
            {items.map((e) => (
              <li key={e.id}>
                <time dateTime={e.date}>{fmt.format(new Date(e.date))}</time> {l(e.titleTr, e.titleEn)}
              </li>
            ))}
          </ol>
        )}
      </QueryState>
      {/* TODO(content): remove the plan when this page's content exists */}
      <PagePlan
        items={[
        { kind: 'text', label: b('Kuruluş hikâyesi (kısa paragraf)', 'Founding story (short paragraph)'), wide: true },
        { kind: 'text', label: b('Zaman çizelgesi: tarih + olay + kaynak bağlantısı', 'Timeline: date + event + source link'), note: 'content/history/index.json', wide: true },
        { kind: 'image', label: b('Olaylara ait fotoğraflar', 'Photos of the events'), ratio: '4 / 3' },
        { kind: 'text', label: b('Tablo: yarışma sonuçları (yıl · yarışma · derece · resmi liste)', 'Table: competition results (year · competition · placement · official list)') },
      ]}
      />
      <Takeoff />{/* EXPERIMENT: delete this line and its import to remove */}
    </>
  );
}
