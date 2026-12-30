// Team page (/team/): leadership, how the club works, the five departments with their members, then alumni. People come from content/team; until they are entered the page shows empty frames.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { Person } from '../components/Person';
import { QueryState } from '../components/QueryState';
import { Slot } from '../components/Slot';
import { DEPARTMENTS } from '../lib/data/departments';
import { useTeam } from '../lib/data/hooks';
import { addTexts } from '../lib/i18n';
import en from '../lib/i18n/locales/en/team.json';
import tr from '../lib/i18n/locales/tr/team.json';
import { useT } from '../lib/i18n/useT';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { useScrollSpy } from '../lib/useScrollSpy';
import styles from './Team.module.css';

addTexts('team', { tr, en });

const SECTIONS = [...DEPARTMENTS.map((d) => `dep-${d}`), 'alumni'];
// TODO(content): real people (H10, H30). Until then: these leadership frames, and 8 empty frames per department (two full rows; 4 on phones).
const LEADERS = ['advisor', 'captain', 'coordinator', 'coordinator'] as const;
const FRAMES = Array.from({ length: 8 }, (_, n) => n);

export default function Team() {
  const t = useT('team');
  const c = useT();
  const query = useTeam();
  const current = useScrollSpy(SECTIONS);
  const strip = useRef<HTMLElement>(null);
  useDocumentMeta({ title: t('title'), description: t('description') });

  // Phones: the strip scrolls sideways, so keep the current link visible in it.
  useEffect(() => {
    const el = strip.current;
    const link = el?.querySelector<HTMLElement>('[aria-current]');
    if (!el || !link || el.scrollWidth <= el.clientWidth) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: link.offsetLeft - 16, behavior: calm ? 'instant' : 'smooth' });
  }, [current]);

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('facts')}</p>

      <QueryState query={query} empty="show">
        {(people) => {
          const active = people.filter((m) => m.active);
          const leaders = active.filter((m) => !m.department);
          const alumni = people.filter((m) => !m.active);
          return (
            <>
              {active.length === 0 && <p className={styles.soon}>{t('soon')}</p>}
              <div className={styles.photo}><Slot kind="image" label={t('photo')} ratio="21 / 9" /></div>

              <section className={styles.block} aria-labelledby="leaders-title">
                <h2 id="leaders-title" className={styles.title}>{t('leadersTitle')}</h2>
                <ul className={`${styles.leaders} ${leaders.length > 0 ? styles.people : ''}`}>
                  {leaders.length > 0
                    ? leaders.map((m) => <li key={m.slug}><Person member={m} /></li>)
                    : LEADERS.map((role, n) => <li key={n}><Slot kind="image" label={t(`roles.${role}`)} ratio="4 / 5" bare /></li>)}
                </ul>
              </section>

              {/* Facts: club bylaws § 4.1, § 4.8, § 7 */}
              <section className={styles.how} aria-labelledby="how-title">
                <h2 id="how-title" className={styles.title}>{t('howTitle')}</h2>
                {t('how', { returnObjects: true }).map((p) => <p key={p}>{p}</p>)}
              </section>

              <nav ref={strip} className={styles.index} aria-label={t('departmentsLabel')}>
                {DEPARTMENTS.map((d) => (
                  <Link key={d} to={`#dep-${d}`} aria-current={current === `dep-${d}` ? 'location' : undefined}>{c(`departments.${d}`)}</Link>
                ))}
                <Link to="#alumni" aria-current={current === 'alumni' ? 'location' : undefined}>{t('alumniShort')}</Link>
              </nav>

              {/* Descriptions: club bylaws § 4.7 */}
              {DEPARTMENTS.map((d) => {
                const all = active.filter((m) => m.department === d);
                const lead = all.find((m) => m.lead);
                return (
                  <section key={d} id={`dep-${d}`} className={styles.dept} aria-labelledby={`dep-${d}-title`}>
                    <div className={styles.deptSide}>
                      <h2 id={`dep-${d}-title`} className={styles.title}>{c(`departments.${d}`)}</h2>
                      <p className={styles.what}>{t(`what.${d}`)}</p>
                      <div className={styles.lead}>
                        {lead ? <Person member={lead} /> : <Slot kind="image" label={t('roles.lead')} bare />}
                      </div>
                    </div>
                    {all.length > 0
                      ? <ul className={`${styles.members} ${styles.people}`}>{all.filter((m) => m !== lead).map((m) => <li key={m.slug}><Person member={m} /></li>)}</ul>
                      : <ul className={styles.members} aria-hidden="true">{FRAMES.map((n) => <li key={n} className={styles.noPhoto} />)}</ul>}
                  </section>
                );
              })}

              <section id="alumni" className={styles.alumni} aria-labelledby="alumni-title">
                <h2 id="alumni-title" className={styles.title}>{t('alumniTitle')}</h2>
                <p className={styles.what}>{t('alumniText')}</p>
                {alumni.length === 0 ? <p>{t('alumniSoon')}</p> : (
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th scope="col">{t('classOf')}</th>
                        <th scope="col">{t('name')}</th>
                        <th scope="col">{t('department')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {alumni.map((m) => (
                        <tr key={m.slug}>
                          <td>{m.graduationYear}</td>
                          <td>{m.name}</td>
                          <td>{m.department && c(`departments.${m.department}`)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>
            </>
          );
        }}
      </QueryState>
    </>
  );
}
