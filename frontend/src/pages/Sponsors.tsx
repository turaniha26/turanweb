// Sponsors page (/sponsors/): the logos from content/sponsors in a strip scrolled by hand, why to support the club, and how to reach it.
import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../app/links';
import { ArrowText } from '../components/ArrowText';
import { QueryState } from '../components/QueryState';
import { SponsorLogo } from '../components/SponsorLogo';
import { useSponsors } from '../lib/data/hooks';
import { addTexts } from '../lib/i18n';
import en from '../lib/i18n/locales/en/sponsors.json';
import tr from '../lib/i18n/locales/tr/sponsors.json';
import { useT } from '../lib/i18n/useT';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import styles from './Sponsors.module.css';

addTexts('sponsors', { tr, en });

export default function Sponsors() {
  const t = useT('sponsors');
  const query = useSponsors();
  useDocumentMeta({ title: t('title'), description: t('description') });
  // The strip is a stop for the Tab key only while there is something to scroll (then the arrow keys move it)
  const strip = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, [query.isSuccess]);
  return (
    <>
      <h1 className={styles.title}>{t('title')}</h1>
      <QueryState query={query}>
        {(items) => (
          <div ref={strip} className={styles.strip} role="region" tabIndex={scrolls ? 0 : undefined} aria-label={t('logosLabel')}>
            <ul className={styles.track}>
              {items.map((s) => <li key={s.id}><SponsorLogo sponsor={s} /></li>)}
            </ul>
          </div>
        )}
      </QueryState>
      {/* Facts: club bylaws § 4.7.5.1, § 10.1–10.4 */}
      <section className={styles.why} aria-labelledby="why-title">
        <h2 id="why-title">{t('whyTitle')}</h2>
        <ul className={styles.whyList}>
          {t('why', { returnObjects: true }).map((reason) => <li key={reason}>{reason}</li>)}
        </ul>
        <p className={styles.note}>{t('note')}</p>
        {/* TODO(content): official contact address and sponsorship deck (H31). Until then Instagram is the club's public channel. */}
        <p>{t('contactText')}</p>
        <p><a className={styles.contact} href={LINKS.instagram} target="_blank" rel="noopener noreferrer"><ArrowText text={t('contactLink')} to="out" /></a></p>
      </section>
    </>
  );
}
