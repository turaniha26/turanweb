// Team page (/team): active members from content/team.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useTeam } from '../lib/data/hooks';
import { useLocalized } from '../lib/i18n/useLocalized';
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
    </>
  );
}
