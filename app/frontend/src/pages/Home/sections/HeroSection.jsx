import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { SECTION_IDS } from '../../../config/site';
import { scrollToElement } from '../../../utils/smoothScroll';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroIntro } from './HeroIntro';
import styles from './HeroSection.module.css';

export function HeroSection({ onOpenMembership, onOpenDonation }) {
  const { t } = useTranslation();

  const handleScrollDown = useCallback(() => {
    const nextSection = document.getElementById(SECTION_IDS.about);
    if (nextSection) {
      scrollToElement(nextSection);
    }
  }, []);

  return (
    <section id={SECTION_IDS.hero} className={styles.heroSection}>
      <HeroBackdrop />

      <div className={styles.heroMainGrid}>
        <div className={styles.heroContent}>
          <HeroIntro
            onOpenMembership={onOpenMembership}
            onOpenDonation={onOpenDonation}
          />
        </div>
      </div>

      <button
        type="button"
        className={styles.heroScrollCue}
        onClick={handleScrollDown}
        aria-label={t('nav.about')}
      >
        <span className={styles.heroScrollTrack} aria-hidden="true">
          <span className={styles.heroScrollDot} />
        </span>
      </button>
    </section>
  );
}
