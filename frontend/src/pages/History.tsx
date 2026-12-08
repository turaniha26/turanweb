// History page (/history): dated milestones from content/history, oldest first.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useHistory } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
import { PagePlan } from '../components/PagePlan';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';

export default function History() {
  const { t, i18n } = useTranslation();
  const l = useLocalized();
  const query = useHistory();
  useDocumentMeta(t('pages.history.title'));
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
        { kind: 'text', label: 'METİN: kuruluş hikâyesi (kısa paragraf)', wide: true },
        { kind: 'text', label: 'ZAMAN ÇİZELGESİ: tarih + olay + kaynak bağlantısı', note: 'content/history/index.json', wide: true },
        { kind: 'image', label: 'GÖRSEL: olaylara ait fotoğraflar', ratio: '4 / 3' },
        { kind: 'text', label: 'TABLO: yarışma sonuçları (yıl · yarışma · derece · resmi liste)' },
      ]}
      />
    </>
  );
}
