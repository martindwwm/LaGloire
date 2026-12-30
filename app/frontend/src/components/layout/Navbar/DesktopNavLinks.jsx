import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { NAV_LINKS } from '../../../config/site';
import { cx } from '../../../utils/cx';
import { SPRING_SNAPPY } from '../../../utils/motion';
import styles from './Navbar.module.css';

/** Liens de navigation horizontaux (masqués sous 1180px). */
export function DesktopNavLinks({ activeSection, onLinkClick }) {
  const { t } = useTranslation();

  return (
    <nav className={styles.navLinks} aria-label="Navigation principale">
      {NAV_LINKS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={cx(styles.navLink, isActive && styles.navLinkActive)}
            aria-current={isActive ? 'location' : undefined}
            onClick={onLinkClick(item.id)}
          >
            {t(item.i18nKey)}
            {isActive && (
              <motion.span
                layoutId="nav-active-underline"
                className={styles.activeUnderline}
                transition={SPRING_SNAPPY}
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}
