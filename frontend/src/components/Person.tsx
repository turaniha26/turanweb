// One member of the team: photo (an empty frame while there is none), name and role. Used on the Team page and for the department captains on Home.
import type { TeamMember } from '@turan/shared';
import { useLocalized } from '../lib/i18n/useLocalized';
import styles from './Person.module.css';

export function Person({ member: { name, roleTr, roleEn, photoUrl } }: { member: TeamMember }) {
  const l = useLocalized();
  return (
    <figure className={styles.person}>
      {photoUrl ? <img className={styles.photo} src={photoUrl} alt="" loading="lazy" decoding="async" /> : <span className={styles.photo} aria-hidden="true" />}
      <figcaption className={styles.text}><strong>{name}</strong><span>{l(roleTr, roleEn)}</span></figcaption>
    </figure>
  );
}
