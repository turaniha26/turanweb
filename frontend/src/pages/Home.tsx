// Home page (/ and /en). Week 2 layout plan: each section has its own structure; Slot boxes mark content still to come.
import { Link } from 'react-router';
import { localizedPath, useLang } from '../app/paths';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { Slot } from '../components/Slot';
import styles from './Home.module.css';

// TODO(content): replace every <Slot> with real content from the team. No invented numbers, names or results.
const AIRCRAFT = ['01', '02', '03'];
const DISCIPLINES = ['Mekanik', 'Aviyonik ve elektronik', 'Yazılım ve otonomi'];
// No "join the team" action: members are selected by the club, there is no open application.
const INSTAGRAM = 'https://www.instagram.com/turan.havacilik/';
const AUDIENCES = [
  { who: 'Firmaysan', act: 'Sponsor ol', to: '/sponsors', external: false },
  { who: 'Merak ediyorsan', act: "Instagram'da takip et", to: INSTAGRAM, external: true },
];

export default function Home() {
  useDocumentMeta();
  const lang = useLang();
  return (
    <>
      {/* Full-bleed hero: video fills the frame, title sits on top, corner marks frame it like a camera view */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroVideo}>
          <Slot kind="video" label="HERO VİDEO: tam ekran uçuş görüntüsü" note="Ekip hazırlayacak · WebM + MP4 + kapak · ≤ 2 MB · sessiz döngü" />
        </div>
        <span className={styles.status} aria-hidden="true">● SİSTEM ÇEVRİMİÇİ</span>
        <div className={styles.heroCopy}>
          <h1 id="hero-title" className={styles.heroTitle}>
            Turan<br />İHA Takımı
          </h1>
          <div className={styles.heroAside}>
            <Slot kind="text" label="METİN 1: tek cümlelik tanıtım" />
            <Slot kind="text" label="ROZET: en güçlü doğrulanmış derece (varsa)" />
          </div>
        </div>
        <dl className={styles.telemetry}>
          {['KURULUŞ', 'ÜYE', 'ÜRETİLEN İHA', 'YARIŞMA'].map((k) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>— <small>TODO</small></dd>
            </div>
          ))}
        </dl>
      </section>

      {/* About: one large statement, a narrow aside, a photo that breaks the column */}
      <section className={styles.about} aria-labelledby="about-title">
        <h2 id="about-title" className={styles.label}>Biz kimiz</h2>
        <div className={styles.statement}>
          <Slot kind="text" label="METİN 2: büyük puntolu 2–3 satırlık açıklama" note="Okul, amaç, ne üretiyoruz (Instagram'dan)" />
        </div>
        <div className={styles.aboutPhoto}>
          <Slot kind="image" label="GÖRSEL 1: atölyede ekip" ratio="3 / 2" />
        </div>
      </section>

      {/* Aircraft: a catalog list, one row per aircraft with counter and spec columns */}
      <section className={styles.catalog} aria-labelledby="aircraft-title">
        <header className={styles.catalogHead}>
          <h2 id="aircraft-title" className={styles.sectionTitle}>Hava araçları</h2>
          <span className={styles.mono}>Katalog · 0{AIRCRAFT.length} kayıt</span>
        </header>
        <ol className={styles.catalogList}>
          {AIRCRAFT.map((n) => (
            <li key={n} className={styles.catalogRow}>
              <span className={styles.counter}>{n} / 0{AIRCRAFT.length}</span>
              <Slot kind="image" label={`İHA ${n} fotoğrafı`} ratio="4 / 3" />
              <div className={styles.catalogText}>
                <Slot kind="text" label={`İHA ${n}: ad + yarışma / yıl`} />
                <dl className={styles.specs}>
                  {['Kanat açıklığı', 'Uçuş süresi', 'Ağırlık', 'Uçuş kontrolcüsü'].map((s) => (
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
        <h2 id="results-title" className={styles.sectionTitle}>Sonuçlar</h2>
        <table className={styles.table}>
          <thead><tr><th>Yıl</th><th>Yarışma</th><th>Derece</th><th>Kaynak</th></tr></thead>
          <tbody>
            {[1, 2, 3].map((i) => (
              <tr key={i}><td>————</td><td>METİN: yarışma adı {i}</td><td>—</td><td>resmi liste bağlantısı</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Team: three discipline columns separated by rules */}
      <section className={styles.team} aria-labelledby="team-title">
        <h2 id="team-title" className={styles.label}>Ekip</h2>
        <div className={styles.disciplines}>
          {DISCIPLINES.map((d) => (
            <div key={d} className={styles.discipline}>
              <h3>{d}</h3>
              <Slot kind="image" label="Sorumlu fotoğrafı + ad + görev" />
            </div>
          ))}
        </div>
      </section>

      {/* Sponsors: one horizontal strip */}
      <section className={styles.sponsors} aria-labelledby="sponsors-title">
        <h2 id="sponsors-title" className={styles.label}>Destekçilerimiz</h2>
        <div className={styles.strip}>
          {[1, 2, 3, 4, 5].map((i) => <Slot key={i} kind="image" label={`LOGO ${i}`} />)}
        </div>
      </section>

      {/* Calls to action: one row per audience, big type, arrow on the right */}
      <section className={styles.audiences} aria-label="Bize ulaşın">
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
    </>
  );
}
