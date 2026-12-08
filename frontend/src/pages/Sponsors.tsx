// Sponsors page (/sponsors): sponsors from content/sponsors.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useSponsors } from '../lib/data/hooks';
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
    </>
  );
}
