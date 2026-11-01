import { Reveal } from '../Reveal/Reveal';
import { cx } from '../../../utils/cx';
import styles from './SectionHeader.module.css';

/**
 * En-tête de section standardisé avec badge doré, titre, filet lumineux et sous-titre.
 */
export function SectionHeader({
  tag,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  return (
    <Reveal
      variant="up"
      className={cx(
        styles.header,
        align === 'center' && styles.center,
        className
      )}
    >
      {tag && <span className={styles.tag}>{tag}</span>}
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.accentLine} aria-hidden="true" />
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </Reveal>
  );
}
