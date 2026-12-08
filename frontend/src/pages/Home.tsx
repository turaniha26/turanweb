// Home page (/ and /en). Week 2 layout plan: each section has its own structure; Slot boxes mark content still to come.
import { Link } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { FlightPath } from '../components/FlightPath';
import { Slot } from '../components/Slot';
import styles from './Home.module.css';
import { useBi } from '../lib/i18n/useBi';

// TODO(content): replace every <Slot> with real content from the team. No invented numbers, names or results.
const AIRCRAFT = ['01', '02', '03'];
// No "join the team" action: members are selected by the club, there is no open application.
const INSTAGRAM = 'https://www.instagram.com/turan.havacilik/';

export default function Home() {
  const b = useBi();
  const DISCIPLINES = [b('Mekanik', 'Mechanical'), b('Aviyonik ve elektronik', 'Avionics and electronics'), b('Yazılım ve otonomi', 'Software and autonomy')];
  const AUDIENCES = [
    { who: b('Firmaysan', 'For companies'), act: b('Sponsor ol', 'Become a sponsor'), to: '/sponsors', external: false },
    { who: b('Merak ediyorsan', 'For the curious'), act: b("Instagram'da takip et", 'Follow on Instagram'), to: INSTAGRAM, external: true },
  ];
  useDocumentMeta();
  const lang = useLang();
  return (
    <>
      {/* Full-bleed hero: video fills the frame, title sits on top, corner marks frame it like a camera view */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroVideo}>
          <Slot kind="video" label={b('HERO VİDEO: tam ekran uçuş görüntüsü', 'HERO VIDEO: full-screen flight footage')} note={b('Ekip hazırlayacak · WebM + MP4 + kapak · ≤ 2 MB · sessiz döngü', 'Made by the team · WebM + MP4 + poster · ≤ 2 MB · muted loop')} />
        </div>
        <span className={styles.status} aria-hidden="true">● {b('SİSTEM ÇEVRİMİÇİ', 'SYSTEM ONLINE')}</span>
        <div className={styles.heroCopy}>
          <h1 id="hero-title" className={styles.heroTitle}>
            Turan<br />{b('İHA Takımı', 'UAV Team')}
          </h1>
          <div className={styles.heroAside}>
            <Slot kind="text" label={b('METİN 1: tek cümlelik tanıtım', 'TEXT 1: one-line introduction')} />
            <Slot kind="text" label={b('ROZET: en güçlü doğrulanmış derece (varsa)', 'BADGE: strongest verified result (if any)')} />
          </div>
        </div>
        <dl className={styles.telemetry}>
          {[b('KURULUŞ', 'FOUNDED'), b('ÜYE', 'MEMBERS'), b('ÜRETİLEN İHA', 'UAVS BUILT'), b('YARIŞMA', 'COMPETITIONS')].map((k) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>— <small>TODO</small></dd>
            </div>
          ))}
        </dl>
      </section>

      <div className={styles.flight}>
        <FlightPath />
      {/* About: one large statement, a narrow aside, a photo that breaks the column */}
      <section className={styles.about} aria-labelledby="about-title">
        <h2 id="about-title" className={styles.label}>{b('Biz kimiz', 'Who we are')}</h2>
        <div className={styles.statement}>
          <Slot kind="text" label={b('METİN 2: büyük puntolu 2–3 satırlık açıklama', 'TEXT 2: 2–3 lines in large type')} note={b("Okul, amaç, ne üretiyoruz (Instagram'dan)", 'School, mission, what we build (from Instagram)')} />
        </div>
        <div className={styles.aboutPhoto}>
          <Slot kind="image" label={b('GÖRSEL 1: atölyede ekip', 'IMAGE 1: team in the workshop')} ratio="3 / 2" />
        </div>
      </section>

      {/* Aircraft: a catalog list, one row per aircraft with counter and spec columns */}
      <section className={styles.catalog} aria-labelledby="aircraft-title">
        <header className={styles.catalogHead}>
          <h2 id="aircraft-title" className={styles.sectionTitle}>{b('Hava araçları', 'Aircraft')}</h2>
          <span className={styles.mono}>{b('Katalog', 'Catalog')} · 0{AIRCRAFT.length} {b('kayıt', 'entries')}</span>
        </header>
        <ol className={styles.catalogList}>
          {AIRCRAFT.map((n) => (
            <li key={n} className={styles.catalogRow}>
              <span className={styles.counter}>{n} / 0{AIRCRAFT.length}</span>
              <Slot kind="image" label={b(`İHA ${n} fotoğrafı`, `UAV ${n} photo`)} ratio="4 / 3" />
              <div className={styles.catalogText}>
                <Slot kind="text" label={b(`İHA ${n}: ad + yarışma / yıl`, `UAV ${n}: name + competition / year`)} />
                <dl className={styles.specs}>
                  {[b('Kanat açıklığı', 'Wingspan'), b('Uçuş süresi', 'Endurance'), b('Ağırlık', 'Weight'), b('Uçuş kontrolcüsü', 'Flight controller')].map((s) => (
                    <div key={s}><dt>{s}</dt><dd>—</dd></div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Results: a dated ledger, not cards */}
      <section className={styles.ledger} aria-labelledby="results-title">
        <h2 id="results-title" className={styles.sectionTitle}>{b('Sonuçlar', 'Results')}</h2>
        <table className={styles.table}>
          <thead><tr><th>{b('Yıl', 'Year')}</th><th>{b('Yarışma', 'Competition')}</th><th>{b('Derece', 'Placement')}</th><th>{b('Kaynak', 'Source')}</th></tr></thead>
          <tbody>
            {[1, 2, 3].map((i) => (
              <tr key={i}><td>————</td><td>{b('METİN: yarışma adı', 'TEXT: competition name')} {i}</td><td>—</td><td>{b('resmi liste bağlantısı', 'official results link')}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Team: three discipline columns separated by rules */}
      <section className={styles.team} aria-labelledby="team-title">
        <h2 id="team-title" className={styles.label}>{b('Ekip', 'Team')}</h2>
        <div className={styles.disciplines}>
          {DISCIPLINES.map((d) => (
            <div key={d} className={styles.discipline}>
              <h3>{d}</h3>
              <Slot kind="image" label={b('Sorumlu fotoğrafı + ad + görev', 'Lead photo + name + role')} />
            </div>
          ))}
        </div>
      </section>

      {/* Sponsors: one horizontal strip */}
      <section className={styles.sponsors} aria-labelledby="sponsors-title">
        <h2 id="sponsors-title" className={styles.label}>{b('Destekçilerimiz', 'Our supporters')}</h2>
        <div className={styles.strip}>
          {[1, 2, 3, 4, 5].map((i) => <Slot key={i} kind="image" label={`LOGO ${i}`} />)}
        </div>
      </section>

      {/* Calls to action: one row per audience, big type, arrow on the right */}
      <section className={styles.audiences} aria-label={b('Bize ulaşın', 'Get in touch')}>
        <ul>
          {AUDIENCES.map((a) => (
            <li key={a.act}>
              {a.external ? (
                <a className={styles.row} href={a.to} target="_blank" rel="noopener noreferrer">
                  <span className={styles.who}>{a.who}</span>
                  <span className={styles.act}>{a.act} <span aria-hidden="true">↗</span></span>
                </a>
              ) : (
                <Link className={styles.row} to={localizedPath(lang, a.to)}>
                  <span className={styles.who}>{a.who}</span>
                  <span className={styles.act}>{a.act} <span aria-hidden="true">→</span></span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>
      </div>
    </>
  );
}
