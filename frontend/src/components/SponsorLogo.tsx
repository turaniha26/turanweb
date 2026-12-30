// One sponsor: the logo on the background it was drawn for, with the name under it. Used on Home and on the Sponsors page.
import type { Sponsor } from '@turan/shared';
import styles from './SponsorLogo.module.css';

export function SponsorLogo({ sponsor: { name, logoUrl, logoGround, url } }: { sponsor: Sponsor }) {
  const body = (
    <>
      <span className={styles.plate} data-ground={logoGround}><img src={logoUrl} alt="" loading="lazy" decoding="async" /></span>
      <span className={styles.name}>{name}</span>
    </>
  );
  return url ? <a className={styles.sponsor} href={url} target="_blank" rel="noopener noreferrer">{body}</a> : <div className={styles.sponsor}>{body}</div>;
}
