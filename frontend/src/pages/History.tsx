// History page (/history): dated milestones from content/history, oldest first.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useHistory } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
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
    </>
  );
}
