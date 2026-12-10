// Team page (/team): the club's ~40 members grouped by department, then alumni. Slot boxes mark content still to come.
import { useTranslation } from 'react-i18next';
import { QueryState } from '../components/QueryState';
import { Slot } from '../components/Slot';
import { useTeam } from '../lib/data/hooks';
import { useBi } from '../lib/i18n/useBi';
import { useLocalized } from '../lib/i18n/useLocalized';
import { useDocumentMeta } from '../lib/seo/useDocumentMeta';
import styles from './Team.module.css';
import { HangarDoor } from '../experiments/HangarDoor';
import { PreflightChecklist } from '../experiments/PreflightChecklist';

// TODO(content): exact member counts per department come from content/team/index.json (field "department").
const PLACEHOLDER_MEMBERS = 8;

export default function Team() {
  const b = useBi();
  const { t } = useTranslation();
  const l = useLocalized();
  const query = useTeam();
  useDocumentMeta(t('pages.team.title'), t('pages.team.description'));

  const departments = [
    { id: 'mechanical', name: b('Mekanik', 'Mechanical'), what: b('Gövde, kanat, üretim', 'Airframe, wings, manufacturing') },
    { id: 'electronics', name: b('Elektronik', 'Electronics'), what: b('Aviyonik, güç, kablolama', 'Avionics, power, wiring') },
    { id: 'software', name: b('Yazılım', 'Software'), what: b('Otonomi, görüntü işleme, yer istasyonu', 'Autonomy, vision, ground station') },
    { id: 'design', name: b('Tasarım', 'Design'), what: b('Görsel kimlik, modelleme, sunum', 'Visual identity, modelling, presentation') },
    { id: 'pr', name: 'PR', what: b('Sosyal medya, sponsorluk, iletişim', 'Social media, sponsorship, outreach') },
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
        {/* EXPERIMENT: HangarDoor wraps the photo; to remove, keep only the Slot */}
        <HangarDoor word={b('Ekip', 'Team')}>
          <Slot kind="image" label={b('Toplu ekip fotoğrafı (tüm 40 kişi)', 'Full team photo (all 40)')} ratio="21 / 9" />
        </HangarDoor>
      </div>

      <section className={styles.leads} aria-labelledby="leads-title">
        <h2 id="leads-title" className={styles.title}>{b('Yönetim', 'Leadership')}</h2>
        <div className={styles.leadRow}>
          <Slot kind="image" label={b('Danışman öğretmen', 'Advisor teacher')} note={b('fotoğraf + ad', 'photo + name')} ratio="4 / 5" />
          <Slot kind="image" label={b('Takım kaptanı', 'Team captain')} note={b('fotoğraf + ad', 'photo + name')} ratio="4 / 5" />
          <Slot kind="text" label={b('Takımın nasıl çalıştığı (2–3 cümle)', 'How the team works (2–3 sentences)')} />
        </div>
      </section>
      <PreflightChecklist />{/* EXPERIMENT: delete this line to remove */}

      <nav className={styles.index} aria-label={b('Departmanlar', 'Departments')}>
        {departments.map((d) => (
          <a key={d.id} href={`#dep-${d.id}`}>
            {d.name}
          </a>
        ))}
        <a href="#alumni">{b('Mezunlar', 'Alumni')}</a>
      </nav>

      {departments.map((d) => (
        <section key={d.id} id={`dep-${d.id}`} className={styles.dept} aria-labelledby={`dep-${d.id}-title`}>
          <div className={styles.deptSide}>
            <h2 id={`dep-${d.id}-title`} className={styles.deptName}>{d.name}</h2>
            <p className={styles.deptWhat}>{d.what}</p>
            <p className={styles.count}>{b('Üye sayısı', 'Members')}: —</p>
            <Slot kind="image" label={b('Departman sorumlusu', 'Department lead')} note={b('fotoğraf + ad', 'photo + name')} ratio="4 / 5" />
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
