import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MenuToggleIcon } from './MenuToggleIcon';
import { YoutubeLiveBadge } from './YoutubeLiveBadge';
import styles from './Navbar.module.css';

export function NavbarActionBar({ ctaLabel, isMenuOpen, onJoin, onToggleMenu }) {
  const { t } = useTranslation();

  return (
    <div className={styles.actions}>
      <YoutubeLiveBadge />
      <LanguageSwitcher />
      <motion.button
        type="button"
        className={styles.ctaButton}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={onJoin}
      >
        {ctaLabel}
      </motion.button>
      <button
        type="button"
        className={styles.mobileToggle}
        onClick={onToggleMenu}
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
      >
        <MenuToggleIcon isOpen={isMenuOpen} />
      </button>
    </div>
  );
}
