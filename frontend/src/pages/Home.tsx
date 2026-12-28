// Home page (/ and /en). Week 2 layout plan: each section has its own structure; Slot boxes mark content still to come.
import { Link } from 'react-router';
import { LINKS } from '../app/links';
import { localizedPath, useLang } from '../app/paths';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import { Slot } from '../components/Slot';
import { SectionIndex } from '../components/SectionIndex';
import { MarginLinks } from '../components/MarginLinks';
import styles from './Home.module.css';
import { useBi } from '../lib/i18n/useBi';
import { QueryState } from '../components/QueryState';
import { useSponsors } from '../lib/data/hooks';

// TODO(content): replace every <Slot> with real content from the team. No invented numbers, names or results.
// Aircraft photos sent by the team (2026-12-14); names and airframes given by the team (2026-12-24). Specs not yet known stay "—".
const AIRCRAFT = [
  { n: '1', slug: 'canan', name: 'Canan', typeTr: 'Sabit kanat', typeEn: 'Fixed wing', frameTr: '3D baskı plastik', frameEn: '3D-printed plastic', fc: '—', src: '/images/projects/fixed-wing.avif', width: 1180, height: 885, altTr: 'Beyaz gövdeli, kanat uçları turuncu sabit kanatlı İHA, ofis sandalyesinin üzerinde', altEn: 'White fixed-wing UAV with orange wingtips, resting on an office chair' },
  { n: '2', slug: 'cenan', name: 'Cenan', typeTr: 'Quadcopter', typeEn: 'Quadcopter', frameTr: 'Turuncu H gövde', frameEn: 'Orange H-frame', fc: 'CubePilot', src: '/images/projects/quadcopter.avif', width: 1188, height: 891, altTr: 'Turuncu gövdeli, yeşil pervaneli, CubePilot uçuş kontrolcülü dört rotorlu İHA, masanın üzerinde', altEn: 'Orange-framed quadcopter with green propellers and a CubePilot flight controller, on a table' },
  { n: '3', slug: 'bartu', name: 'Bartu', typeTr: 'Sabit kanat', typeEn: 'Fixed wing', frameTr: 'Ahşap hazır gövde', frameEn: 'Ready-made wooden airframe', fc: '—', src: '/images/projects/high-wing.avif', width: 336, height: 252, altTr: 'Beyaz-lacivert, yüksek kanatlı küçük model uçak, karo zeminde', altEn: 'Small white and navy high-wing model aeroplane on a tiled floor' },
];
// No "join the team" action: members are selected by the club, there is no open application.

export default function Home() {
  const b = useBi();
  const DISCIPLINES = [b('Mekanik', 'Mechanical'), b('Elektrik-Elektronik', 'Electrical-Electronics'), b('Yazılım', 'Software'), b('Tasarım', 'Design'), b('PR', 'PR')];
  const AUDIENCES = [
    { who: b('Firmaysan', 'For companies'), act: b('Sponsor ol', 'Become a sponsor'), to: '/sponsors', external: false },
    { who: b('Merak ediyorsan', 'For the curious'), act: b("Instagram'da takip et", 'Follow on Instagram'), to: LINKS.instagram, external: true },
  ];
  useDocumentMeta();
  const lang = useLang();
  const sponsorsQuery = useSponsors();
  return (
    <>
      {/* Full-bleed hero: video fills the frame, title sits on top, title and a one-line intro beside it */}
      <SectionIndex
        label={b('Bu sayfada', 'On this page')}
        after="hero"
        items={[
          { id: 'about', text: b('Biz kimiz', 'Who we are') },
          { id: 'aircraft', text: b('Hava araçları', 'Aircraft') },
          { id: 'team', text: b('Ekip', 'Team') },
          { id: 'sponsors', text: b('Destekçilerimiz', 'Our supporters') },
        ]}
      />
      <MarginLinks
        label={b('Hızlı bağlantılar', 'Quick links')}
        after="hero"
        fadeBefore="contact"
        items={[
          { text: b("Instagram'da takip et", 'Follow on Instagram'), to: LINKS.instagram, external: true },
          { text: b('Sponsor ol', 'Become a sponsor'), to: localizedPath(lang, '/sponsors') },
          { text: b('Başa dön ↑', 'Back to top ↑'), to: '#hero' },
        ]}
      />
      <section id="hero" className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroVideo}>
          <Slot kind="video" label={b('Tam ekran uçuş görüntüsü', 'Full-screen flight footage')} note={b('Ekip hazırlayacak · WebM + MP4 + kapak · ≤ 2 MB · sessiz döngü', 'Made by the team · WebM + MP4 + poster · ≤ 2 MB · muted loop')} />
        </div>
        <div className={styles.heroCopy}>
          <h1 id="hero-title" className={styles.heroTitle}>
            Turan<span className={styles.heroSub}>{b('İHA Kulübü', 'UAV Club')}</span>
          </h1>
          <div className={styles.heroAside}>
            {/* Facts: research note § 1–2 (school name: official site; departments and size: club) */}
            <p className={styles.heroLede}>
              {b(
                'Hacı Şöhret Demiröz Fen Lisesi öğrencilerinin insansız hava aracı tasarlayıp ürettiği kulüp. İki uçağımız ve bir dronumuz var; sıradaki hedefimiz kamerayla kendi kendine inen bir VTOL.',
                'The club where students of Hacı Şöhret Demiröz Fen Lisesi design and build unmanned aircraft. We have two aeroplanes and a drone; next up is a VTOL that lands itself using a camera.',
              )}
            </p>
          </div>
        </div>
      </section>

      <div className={styles.flight}>
      {/* About: one large statement, a narrow aside, a photo that breaks the column */}
      <section id="about" className={styles.about} aria-labelledby="about-title">
        <h2 id="about-title" className={styles.sectionTitle}>{b('Biz kimiz', 'Who we are')}</h2>
        <div className={styles.statement}>
          {/* Facts: club bylaws § 1.1 and § 4.1; ~40 members: research note § 2 */}
          <p className={styles.statementText}>
            {b(
              'Turan Havacılık ve Bilişim Kulübü, Başakşehir’deki Hacı Şöhret Demiröz Fen Lisesi’nde havacılık, insansız hava araçları, gömülü sistemler ve yazılım alanlarında proje üreten bir öğrenci teknoloji takımı. Yaklaşık 40 öğrenci; yazılım, mekanik, elektrik-elektronik, tasarım ve PR olmak üzere beş departmanda çalışıyor. Hedefimiz yalnızca yarışmalarda derece almak değil, mezun olduktan sonra da süren bir mühendislik kültürü kurmak.',
              'Turan Aviation and Informatics Club is a student technology team at Hacı Şöhret Demiröz Fen Lisesi in Başakşehir, Istanbul, building projects in aviation, unmanned aircraft, embedded systems and software. About 40 students work in five departments: software, mechanical, electrical-electronics, design and PR. Our goal is not only to place in competitions but to build an engineering culture that lasts beyond graduation.',
            )}
          </p>
        </div>
        <div className={styles.aboutPhoto}>
          <Slot kind="image" label={b('Atölyede ekip', 'Team in the workshop')} />
        </div>
      </section>

      {/* Aircraft: one row per aircraft, photo + name + spec list */}
      <section id="aircraft" className={styles.catalog} aria-labelledby="aircraft-title">
        <h2 id="aircraft-title" className={styles.sectionTitle}>{b('Hava araçları', 'Aircraft')}</h2>
        <ol className={styles.catalogList}>
          {AIRCRAFT.map(({ n, slug, name, typeTr, typeEn, frameTr, frameEn, fc, src, width, height, altTr, altEn }) => (
            <li key={n} className={styles.catalogRow}>
              <img className={styles.catalogPhoto} src={src} width={width} height={height} alt={b(altTr, altEn)} loading="lazy" decoding="async" />
              <div className={styles.catalogText}>
                <h3 className={styles.catalogName}><Link to={localizedPath(lang, `/projects/${slug}`)}>{name}</Link></h3>
                <dl className={styles.specs}>
                  {[[b('Tür', 'Type'), b(typeTr, typeEn)], [b('Gövde', 'Airframe'), b(frameTr, frameEn)], [b('Uçuş kontrolcüsü', 'Flight controller'), fc]].map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Team: three discipline columns separated by rules */}
      <section id="team" className={styles.team} aria-labelledby="team-title">
        <h2 id="team-title" className={styles.sectionTitle}>{b('Ekip', 'Team')}</h2>
        <div className={styles.disciplines}>
          {DISCIPLINES.map((d) => (
            <div key={d} className={styles.discipline}>
              <h3>{d}</h3>
              <Slot kind="image" label={b('Kaptan: fotoğraf + ad', 'Captain: photo + name')} />
            </div>
          ))}
        </div>
      </section>

      {/* Sponsors: one horizontal strip */}
      <section id="sponsors" className={styles.sponsors} aria-labelledby="sponsors-title">
        <h2 id="sponsors-title" className={styles.sectionTitle}>{b('Destekçilerimiz', 'Our supporters')}</h2>
        <QueryState query={sponsorsQuery}>
          {(items) => (
            <div className={styles.strip}>
              {items.map((sponsor) => (
                <figure key={sponsor.id} className={styles.sponsor}>
                  <img className={styles.logo} src={sponsor.logoUrl} alt={sponsor.name} loading="lazy" decoding="async" />
                  <figcaption className={styles.sponsorName}>{sponsor.name}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </QueryState>
      </section>

      {/* Calls to action: one row per audience, big type, arrow on the right */}
      <section id="contact" className={styles.audiences} aria-label={b('Bize ulaşın', 'Get in touch')}>
        <ul>
          {AUDIENCES.map((a) => (
            <li key={a.act}>
              {a.external ? (
                <a className={styles.row} href={a.to} target="_blank" rel="noopener noreferrer">
                  <span className={styles.who}>{a.who}</span>
                  <span className={styles.act}>{a.act}<span className={styles.arrow} aria-hidden="true">{'\u00a0'}↗</span></span>
                </a>
              ) : (
                <Link className={styles.row} to={localizedPath(lang, a.to)}>
                  <span className={styles.who}>{a.who}</span>
                  <span className={styles.act}>{a.act}<span className={styles.arrow} aria-hidden="true">{'\u00a0'}→</span></span>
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
