import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { NAV_LINKS } from '../../../config/site';
import { cx } from '../../../utils/cx';
import { EASE_OUT_EXPO } from '../../../utils/motion';
import styles from './Navbar.module.css';

const DRAWER_MOTION = {
  initial: { opacity: 0, y: -12, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.98 },
  transition: { duration: 0.22, ease: EASE_OUT_EXPO },
};

/** Tiroir de navigation mobile avec fond flouté cliquable. */
export function MobileDrawer({ isOpen, activeSection, ctaLabel, onClose, onLinkClick, onJoin }) {
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className={styles.mobileBackdrop} onClick={onClose} aria-hidden="true" />
          <motion.nav className={styles.mobileDrawer} aria-label="Menu mobile" {...DRAWER_MOTION}>
            <div className={styles.mobileDrawerLinks}>
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={cx(styles.mobileNavLink, isActive && styles.mobileNavLinkActive)}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={onLinkClick(item.id)}
                  >
                    <span>{t(item.i18nKey)}</span>
                    {isActive && <span className={styles.mobileActiveDot} aria-hidden="true" />}
                  </a>
                );
              })}
            </div>

            <div className={styles.mobileDrawerFooter}>
              <button type="button" className={styles.mobileCtaButton} onClick={onJoin}>
                {ctaLabel || t('nav.joinCta')}
              </button>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
