// Home page (/ and /en/): hero, who we are, aircraft, team, sponsors, what to do next. Texts: lib/i18n/locales; aircraft: content/projects (featured: true). Slot boxes mark content still to come.
import { Link } from 'react-router';
import { LINKS } from '../app/links';
import { localizedPath, useLang } from '../app/paths';
import { ArrowText } from '../components/ArrowText';
import { Container } from '../components/Container';
import { MarginLinks } from '../components/MarginLinks';
import { Person } from '../components/Person';
import { QueryState } from '../components/QueryState';
import { SectionIndex } from '../components/SectionIndex';
import { Slot } from '../components/Slot';
import { Specs } from '../components/Specs';
import { SponsorLogo } from '../components/SponsorLogo';
import { DEPARTMENTS } from '../lib/data/departments';
import { useProjects, useSponsors, useTeam } from '../lib/data/hooks';
import { addTexts } from '../lib/i18n';
import en from '../lib/i18n/locales/en/home.json';
import tr from '../lib/i18n/locales/tr/home.json';
import { useLocalized } from '../lib/i18n/useLocalized';
import { useT } from '../lib/i18n/useT';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import styles from './Home.module.css';

addTexts('home', { tr, en });

// TODO(content): replace every <Slot> with real content from the team. No invented numbers, names or results.
export default function Home() {
  const t = useT('home');
  const c = useT();
  const l = useLocalized();
  const lang = useLang();
  const projects = useProjects();
  const sponsors = useSponsors();
  const team = useTeam().data ?? [];
  useDocumentMeta({ description: t('description') });
  return (
    <>
      <SectionIndex
        label={t('onThisPage')}
        after="hero"
        items={[
          { id: 'about', text: t('aboutTitle') },
          { id: 'aircraft', text: t('aircraftTitle') },
          { id: 'team', text: t('teamTitle') },
          { id: 'sponsors', text: t('sponsorsTitle') },
        ]}
      />
      <MarginLinks
        label={t('quickLinks')}
        after="hero"
        fadeBefore="contact"
        items={[
          { text: t('follow'), to: LINKS.instagram, external: true },
          { text: t('becomeSponsor'), to: localizedPath(lang, 'sponsors') },
          { text: t('toTop'), to: '#top' },
        ]}
      />
      {/* Hero, edge to edge: the video, then the title and a short intro in a plain band under it */}
      <section id="hero" className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroVideo}>
          <Slot kind="video" label={t('video')} />
        </div>
        <div className={styles.heroCopy}>
          <h1 id="hero-title" className={styles.heroTitle}>
            Turan <span className={styles.heroSub}>{t('sub')}</span>
          </h1>
          {/* Facts: research note § 1–2; aircraft: content/projects */}
          <p className={styles.heroLede}>{t('lede')}</p>
        </div>
      </section>

      <Container>
        {/* Title, then the statement and the photo side by side at equal size */}
        <section id="about" className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title" className={styles.sectionTitle}>{t('aboutTitle')}</h2>
          {/* Facts: club bylaws § 1.1 and § 4.1; ~40 members: research note § 2 */}
          <p className={styles.statement}>{t('about')}</p>
          <div className={styles.aboutPhoto}>
            <Slot kind="image" label={t('aboutPhoto')} />
          </div>
        </section>

        {/* One row per aircraft: photo, name, specifications */}
        <section id="aircraft" className={styles.section} aria-labelledby="aircraft-title">
          <h2 id="aircraft-title" className={styles.sectionTitle}>{t('aircraftTitle')}</h2>
          <QueryState query={projects}>
            {(items) => (
              <ul className={styles.catalog}>
                {items.filter((p) => p.featured).map((p) => (
                  <li key={p.slug} className={styles.catalogRow}>
                    <img className={styles.catalogPhoto} src={p.coverImage} alt={l(p.coverAltTr, p.coverAltEn)} loading="lazy" decoding="async" />
                    <div className={styles.catalogText}>
                      <h3 className={styles.catalogName}><Link to={localizedPath(lang, `projects/${p.slug}`)}><ArrowText text={l(p.titleTr, p.titleEn)} /></Link></h3>
                      <p>{l(p.summaryTr, p.summaryEn)}</p>
                      <Specs specs={p.specs} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </QueryState>
          <p className={styles.more}><Link to={localizedPath(lang, 'projects')}><ArrowText text={t('allProjects')} /></Link></p>
        </section>

        {/* One column per department, separated by rules: its name and its captain (content/team, lead: true) */}
        <section id="team" className={styles.section} aria-labelledby="team-title">
          <h2 id="team-title" className={styles.sectionTitle}>{t('teamTitle')}</h2>
          <div className={styles.departments}>
            {DEPARTMENTS.map((d) => {
              const captain = team.find((m) => m.department === d && m.lead && m.active);
              return (
                <div key={d} className={styles.department}>
                  <h3><Link to={`${localizedPath(lang, 'team')}#dep-${d}`}><ArrowText text={c(`departments.${d}`)} /></Link></h3>
                  {captain ? <Person member={captain} /> : <Slot kind="image" label={t('captain')} ratio="4 / 5" />}
                </div>
              );
            })}
          </div>
        </section>

        <section id="sponsors" className={styles.section} aria-labelledby="sponsors-title">
          <h2 id="sponsors-title" className={styles.sectionTitle}>{t('sponsorsTitle')}</h2>
          <QueryState query={sponsors}>
            {(items) => (
              <ul className={styles.sponsors}>
                {items.map((s) => <li key={s.id}><SponsorLogo sponsor={s} /></li>)}
              </ul>
            )}
          </QueryState>
        </section>

        {/* One large row per audience. No "join the team" action: the club selects its members, there is no open application. */}
        <section id="contact" className={styles.audiences} aria-label={t('contact')}>
          <ul>
            <li>
              <Link className={styles.row} to={localizedPath(lang, 'sponsors')}>
                <span className={styles.who}>{t('forCompanies')}</span>
                <span className={styles.act}><ArrowText text={t('becomeSponsor')} /></span>
              </Link>
            </li>
            <li>
              <a className={styles.row} href={LINKS.instagram} target="_blank" rel="noopener noreferrer">
                <span className={styles.who}>{t('forCurious')}</span>
                <span className={styles.act}><ArrowText text={t('follow')} to="out" /></span>
              </a>
            </li>
          </ul>
        </section>
      </Container>
    </>
  );
}
