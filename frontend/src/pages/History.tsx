// History page (/history/): dated milestones from content/history, oldest first. Until the first one arrives the page says what is known and what is coming.
import { useLang } from '../app/paths';
import { ArrowText } from '../components/ArrowText';
import { QueryState } from '../components/QueryState';
import { useHistory } from '../lib/data/hooks';
import { addTexts } from '../lib/i18n';
import en from '../lib/i18n/locales/en/history.json';
import tr from '../lib/i18n/locales/tr/history.json';
import { useLocalized } from '../lib/i18n/useLocalized';
import { useT } from '../lib/i18n/useT';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import styles from './History.module.css';

addTexts('history', { tr, en });

export default function History() {
  const t = useT('history');
  const l = useLocalized();
  const lang = useLang();
  const query = useHistory();
  useDocumentMeta({ title: t('title'), description: t('description') });
  /** "2021-10-01" → 1 Ekim 2021, "2021-10" → Ekim 2021, "2021" → 2021. In UTC, or a visitor west of Greenwich would see the day before. */
  const format = (date: string) => new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', {
    year: 'numeric', month: date.length > 4 ? 'long' : undefined, day: date.length > 7 ? 'numeric' : undefined, timeZone: 'UTC',
  }).format(new Date(date));
  return (
    <>
      <h1>{t('title')}</h1>
      <QueryState query={query} empty="show">
        {(items) => items.length === 0 ? (
          // TODO(content): H11, content/history/index.json. 2021 is the club's own statement (RESEARCH-SCHOOL-AND-TEAM.md § 2).
          <p>{t('soon')}</p>
        ) : (
          <ol className={styles.timeline}>
            {items.map((e) => (
              <li key={e.id}>
                <time dateTime={e.date}>{format(e.date)}</time>
                <div>
                  <h2>{l(e.titleTr, e.titleEn)}</h2>
                  {e.bodyTr && <p>{l(e.bodyTr, e.bodyEn)}</p>}
                  {e.imageUrl && <img src={e.imageUrl} alt={l(e.imageAltTr, e.imageAltEn)} loading="lazy" decoding="async" />}
                  {e.source?.startsWith('http') && <p><a href={e.source} target="_blank" rel="noopener noreferrer"><ArrowText text={t('source')} to="out" /></a></p>}
                </div>
              </li>
            ))}
          </ol>
        )}
      </QueryState>
    </>
  );
}
