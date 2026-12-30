import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { SPRING_SOFT } from '../../../utils/motion';
import { Button } from '../Button/Button';
import styles from './CookieConsent.module.css';

/**
 * Bannière flottante de consentement aux cookies affichée à la première visite.
 * Propose 3 actions symétriques (Tout refuser, Personnaliser, Tout accepter) sans dark pattern.
 */
export function CookieBanner({ isVisible, onAcceptAll, onRejectAll, onCustomize, onOpenPrivacy }) {
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          className={styles.bannerWrap}
          role="dialog"
          aria-live="polite"
          aria-label={t('cookies.banner.title')}
          initial={{ opacity: 0, x: 64 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 48 }}
          transition={SPRING_SOFT}
        >
          <div className={styles.bannerCard}>
            <div className={styles.bannerContent}>
              <div className={styles.bannerBadgeRow}>
                <span className={styles.bannerIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </span>
                <span className={styles.bannerBadge}>{t('cookies.banner.badge')}</span>
              </div>

              <h2 className={styles.bannerTitle}>{t('cookies.banner.title')}</h2>
              <p className={styles.bannerText}>
                {t('cookies.banner.description')}{' '}
                <button
                  type="button"
                  className={styles.privacyLinkBtn}
                  onClick={onOpenPrivacy}
                >
                  {t('cookies.banner.privacyLink')}
                </button>
              </p>
            </div>

            <div className={styles.bannerActions}>
              <Button type="button" variant="secondary" size="sm" onClick={onRejectAll}>
                {t('cookies.banner.rejectAll')}
              </Button>
              <Button type="button" variant="ghost" size="sm" onClick={onCustomize}>
                {t('cookies.banner.customize')}
              </Button>
              <Button type="button" variant="primary" size="sm" onClick={onAcceptAll}>
                {t('cookies.banner.acceptAll')}
              </Button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
