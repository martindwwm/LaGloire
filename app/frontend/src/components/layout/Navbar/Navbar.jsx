import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import logoImg from '../../../assets/LaGloire-removebg-preview.png';
import { NAV_LINKS, SECTION_IDS } from '../../../config/site';
import { MEMBERSHIP_TIERS } from '../../../utils/constants';
import { cx } from '../../../utils/cx';
import { SPRING_SNAPPY } from '../../../utils/motion';
import { LanguageSwitcher } from './LanguageSwitcher';
import { YoutubeLiveBadge } from './YoutubeLiveBadge';
import styles from './Navbar.module.css';

export function Navbar({
  onOpenMembership,
  activeSection = SECTION_IDS.hero,
  isScrolled = false,
  onNavigate,
}) {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId) => (event) => {
    setMobileOpen(false);
    if (onNavigate) onNavigate(sectionId, event);
  };

  return (
    <header className={cx(styles.navbar, isScrolled && styles.navbarScrolled)}>
      <div className={styles.inner}>
        <a
          href={`#${SECTION_IDS.hero}`}
          className={styles.brand}
          onClick={handleLinkClick(SECTION_IDS.hero)}
        >
          <img
            src={logoImg}
            alt="Logo LaGloire"
            className={styles.brandLogoImg}
          />
          <div className={styles.brandTextGroup}>
            <span className={styles.brandName}>{t('nav.brandName')}</span>
            <span className={styles.brandSub}>{t('nav.brandSub')}</span>
          </div>
        </a>

        <nav
          className={cx(styles.navLinks, mobileOpen && styles.mobileOpen)}
          aria-label="Navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cx(styles.navLink, isActive && styles.navLinkActive)}
                aria-current={isActive ? 'location' : undefined}
                onClick={handleLinkClick(item.id)}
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

        <div className={styles.actions}>
          <YoutubeLiveBadge />
          <LanguageSwitcher />

          <motion.button
            type="button"
            className={styles.ctaButton}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenMembership(MEMBERSHIP_TIERS.MEMBER)}
          >
            {t('nav.joinCta')}
          </motion.button>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
