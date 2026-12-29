// Sponsors page (/sponsors): sponsors from content/sponsors.
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { useSponsors } from '../lib/data/hooks';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { useBi } from '../lib/i18n/useBi';
import styles from './Sponsors.module.css';

// Sponsors are real; the team adds them to content/sponsors when ready.
export default function Sponsors() {
  const b = useBi();
  const { t } = useTranslation();
  const query = useSponsors();
  useDocumentMeta(t('pages.sponsors.title'), t('pages.sponsors.description'));
  return (
    <>
      <h1 className={styles.title}>{t('pages.sponsors.title')}</h1>
      <QueryState query={query}>
        {(items) => {
          // Repeat the logos so one copy is at least 5 wide, then double it for a seamless loop.
          const copies = Math.max(1, Math.ceil(5 / Math.max(items.length, 1)));
          const run = Array.from({ length: copies * 2 }, (_, c) => items.map((s) => ({ s, c }))).flat();
          return (
            <div className={styles.strip}>
              <ul className={styles.track} style={{ '--count': items.length * copies } as CSSProperties}>
                {run.map(({ s, c }) => {
                  const hidden = c > 0;
                  const logo = <img src={s.logoUrl} alt={hidden ? '' : s.name} loading="lazy" decoding="async" />;
                  return (
                    <li key={`${s.id}-${c}`} className={styles.logo} aria-hidden={hidden || undefined}>
                      {s.url ? <a href={s.url} rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>{logo}</a> : logo}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        }}
      </QueryState>
      {/* Facts: club bylaws § 4.7.5.1, § 10.1–10.4 */}
      <section className={styles.why} aria-labelledby="why-title">
        <h2 id="why-title" className={styles.whyTitle}>{b('Neden destek olmalısınız', 'Why support us')}</h2>
        <ul className={styles.whyList}>
          <li>{b('Lise öğrencilerinin insansız hava aracı, gömülü sistem ve yazılım projelerini tasarlayıp ürettiği bir takıma katkı verirsiniz.', 'You back a team of high-school students who design and build unmanned aircraft, embedded systems and software.')}</li>
          <li>{b('Destekler doğrudan projelerimize gider: hava araçlarımızın, atölye çalışmalarımızın ve yeni projelerimizin malzeme ve üretim ihtiyaçlarına.', 'Support goes straight into our projects: materials and production for our aircraft, workshop work and new projects.')}</li>
          <li>{b('Size taahhüt edilen görünürlük (logo, sosyal medya, etkinlik) takip edilir ve dönem sonunda raporlanır.', 'The visibility promised to you (logo, social media, events) is tracked and reported at the end of each term.')}</li>
          <li>{b('Nakdi desteğin yanında malzeme, ekipman ve hizmet desteği de kabul edilir ve hangi projede kullanıldığı kayda geçer.', 'Besides funding, we accept materials, equipment and services, and record which project each one was used in.')}</li>
        </ul>
        <p className={styles.note}>{b('Her sponsorluk, danışman öğretmen aracılığıyla okul müdürlüğünün onayıyla yapılır.', 'Every sponsorship is made with the approval of the school management, through the advisor teacher.')}</p>
        {/* TODO(content): contact address and sponsorship deck (H31) */}
      </section>
    </>
  );
}
