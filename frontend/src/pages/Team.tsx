// Team page (/team): the club's ~40 members grouped by department, then alumni. Slot boxes mark content still to come.
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { Slot } from '../components/Slot';
import { useTeam } from '../lib/data/hooks';
import { useBi } from '../lib/i18n/useBi';
import { useLocalized } from '../lib/i18n/useLocalized';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import styles from './Team.module.css';

// TODO(content): exact member counts per department come from content/team/index.json (field "department").
const PLACEHOLDER_MEMBERS = 8;

export default function Team() {
  const b = useBi();
  const { t } = useTranslation();
  const l = useLocalized();
  const query = useTeam();
  useDocumentMeta(t('pages.team.title'), t('pages.team.description'));
  // Scroll spy: the index link of the section under the sticky strip is marked as current while scrolling.
  const [current, setCurrent] = useState('');
  useEffect(() => {
    const ids = [...document.querySelectorAll<HTMLElement>('section[id^="dep-"], section#alumni')].map((s) => s.id);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let id = '';
      for (const sid of ids) {
        const el = document.getElementById(sid);
        if (el && el.getBoundingClientRect().top <= line) id = sid;
      }
      setCurrent(id);
    };
    const on = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(frame); };
  }, []);
  // Phones: the strip scrolls sideways, so keep the current link visible in it.
  useEffect(() => {
    if (!current) return;
    const link = document.querySelector<HTMLElement>(`nav a[href="#${current}"]`);
    const strip = link?.parentElement;
    if (link && strip && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: link.offsetLeft - 16, behavior: 'smooth' });
  }, [current]);

  const departments = [
    // Descriptions: club bylaws § 4.7 (2026-12-24)
    { id: 'mechanical', name: b('Mekanik', 'Mechanical'), what: b('Gövde, iniş takımı ve montaj. Tasarımın hazırladığı 3D modelleri üretir, parçaları birleştirir.', 'Airframe, landing gear and assembly. Builds the 3D models from Design and puts the parts together.') },
    { id: 'electronics', name: b('Elektrik-Elektronik', 'Electrical-Electronics'), what: b('Güç sistemleri, uçuş kontrol kartı, sensörler, haberleşme ve kablolama.', 'Power systems, flight controller, sensors, communication and wiring.') },
    { id: 'software', name: b('Yazılım', 'Software'), what: b('Uçuş yazılımı, yer istasyonu, otonomi ve görüntü işleme.', 'Flight software, ground station, autonomy and image processing.') },
    { id: 'design', name: b('Tasarım', 'Design'), what: b('Araç ve parçaların 3D modellemesi; üretim malzemesini ve tekniğini belirler.', '3D modelling of aircraft and parts; chooses the material and production method.') },
    { id: 'pr', name: 'PR', what: b('Sponsorluk ve dış bağlantılar, kulüp içi iletişim ve sosyal medya.', 'Sponsorship and outside contacts, internal communication and social media.') },
  ];

  return (
    <>
      <header className={styles.head}>
        <h1 className={styles.title}>{t('pages.team.title')}</h1>
        <p className={styles.meta}>
          {b('~40 üye', '~40 members')} · {departments.length} {b('departman', 'departments')} · {b('mezunlar', 'alumni')}
        </p>
      </header>

      {/* Real data, when content/team has entries */}
      <QueryState query={query}>
        {(items) => (
          <ul>
            {items.map((m) => (
              <li key={m.slug}>{m.name}, {l(m.roleTr, m.roleEn)}</li>
            ))}
          </ul>
        )}
      </QueryState>

      {/* TODO(content): replace the plan below with real members */}
      <div className={styles.hero}>
        <Slot kind="image" label={b('Toplu ekip fotoğrafı (tüm 40 kişi)', 'Full team photo (all 40)')} ratio="21 / 9" />
      </div>

      <section className={styles.leads} aria-labelledby="leads-title">
        <h2 id="leads-title" className={styles.title}>{b('Yönetim', 'Leadership')}</h2>
        <div className={styles.leadRow}>
          <Slot kind="image" label={b('Danışman öğretmen', 'Advisor teacher')} note={b('fotoğraf + ad', 'photo + name')} ratio="4 / 5" />
          <Slot kind="image" label={b('Takım kaptanı', 'Team captain')} note={b('fotoğraf + ad', 'photo + name')} ratio="4 / 5" />
          {/* Facts: club bylaws § 4.1, § 4.8, § 7 */}
          <div className={styles.howText}>
            <h2 className={styles.howTitle}>{b('Nasıl çalışıyoruz', 'How we work')}</h2>
            <p>{b(
              'Kulüp beş departmandan oluşur: Yazılım, Mekanik, Elektrik-Elektronik, Tasarım ve PR. Her departmanı bir departman kaptanı yönetir; Takım Kaptanı departmanlar arasındaki uyumu ve ortak takvimi yürütür, iki Takım Koordinatörü de genel çalışmayı izler. Kulüp, danışman öğretmen ve okul müdürlüğünün gözetiminde çalışır.',
              'The club has five departments: Software, Mechanical, Electrical-Electronics, Design and PR. Each is led by a department captain; the Team Captain keeps the departments in step and runs the shared schedule, and two Team Coordinators follow the overall work. The club works under the supervision of the advisor teacher and the school management.',
            )}</p>
            <p>{b(
              'Görevler sprintlerle planlanır ve Planka üzerinden takip edilir. Her üye kendi çalışmasını belgeler; böylece üretilen bilgi kişilerde değil, kulübün arşivinde kalır.',
              'Work is planned in sprints and tracked on Planka. Every member documents their own work, so what we learn stays in the club’s archive, not with individuals.',
            )}</p>
          </div>
        </div>
      </section>

      <nav className={styles.index} aria-label={b('Departmanlar', 'Departments')}>
        {departments.map((d) => (
          <a key={d.id} href={`#dep-${d.id}`} aria-current={current === `dep-${d.id}` ? 'location' : undefined}>
            {d.name}
          </a>
        ))}
        <a href="#alumni" aria-current={current === 'alumni' ? 'location' : undefined}>{b('Mezunlar', 'Alumni')}</a>
      </nav>

      {departments.map((d) => (
        <section key={d.id} id={`dep-${d.id}`} className={styles.dept} aria-labelledby={`dep-${d.id}-title`}>
          <div className={styles.deptSide}>
            <h2 id={`dep-${d.id}-title`} className={styles.deptName}>{d.name}</h2>
            <p className={styles.deptWhat}>{d.what}</p>
            <p className={styles.count}>{b('Üye sayısı', 'Members')}: —</p>
            <div className={styles.lead}>
              <Slot kind="image" label={b('Departman kaptanı', 'Department captain')} note={b('fotoğraf + ad', 'photo + name')} />
            </div>
          </div>
          <ul className={styles.members}>
            {Array.from({ length: PLACEHOLDER_MEMBERS }, (_, n) => (
              <li key={n}>
                <Slot kind="image" label={b(`Üye ${n + 1}`, `Member ${n + 1}`)} note={b('fotoğraf · ad · görev', 'photo · name · role')} ratio="1 / 1" />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section id="alumni" className={styles.alumni} aria-labelledby="alumni-title">
        <h2 id="alumni-title" className={styles.deptName}>{b('Mezunlarımız', 'Our alumni')}</h2>
        <p className={styles.deptWhat}>{b('Takımda emeği geçen ve okuldan mezun olan üyeler.', 'Members who worked on the team and have graduated.')}</p>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{b('Mezuniyet', 'Class of')}</th>
              <th>{b('Ad', 'Name')}</th>
              <th>{b('Departman', 'Department')}</th>
              <th>{b('Şimdi', 'Now')}</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4].map((n) => (
              <tr key={n}>
                <td>————</td>
                <td>{b('Ad soyad', 'Full name')}</td>
                <td>—</td>
                <td>{b('üniversite / bölüm (isteğe bağlı)', 'university / programme (optional)')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
