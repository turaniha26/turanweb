// Specification list of a project (type, airframe, …) from content/projects. Used on Home and on the project page.
import type { Project } from '@turan/shared';
import { useLocalized } from '../lib/i18n/useLocalized';
import styles from './Specs.module.css';

export function Specs({ specs }: { specs: Project['specs'] }) {
  const l = useLocalized();
  if (specs.length === 0) return null;
  return (
    <dl className={styles.specs}>
      {specs.map((s) => (
        <div key={s.labelTr}><dt>{l(s.labelTr, s.labelEn)}</dt><dd>{l(s.valueTr, s.valueEn)}</dd></div>
      ))}
    </dl>
  );
}
