import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../../components/common';
import { SECTION_IDS } from '../../../config/site';
import { MEMBERSHIP_TIERS } from '../../../utils/constants';
import { EASE_OUT_EXPO, SPRING_SOFT } from '../../../utils/motion';
import { HeroCarouselRow } from './HeroCarouselRow';
import { MissionIcon } from './MissionIcon';
import sharedStyles from '../HomePage.module.css';
import styles from './HeroSection.module.css';

export function HeroSection({ onOpenMembership, onOpenDonation }) {
  const { t } = useTranslation();
  const [activeMission, setActiveMission] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const missions = t('hero.missions', { returnObjects: true });
  const testimonials = t('hero.testimonials', { returnObjects: true });

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveMission((prev) => (prev + 1) % missions.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, missions.length]);

  const current = missions[activeMission] || missions[0];
  const currentTestimonial =
    testimonials[activeMission % testimonials.length] || testimonials[0];

  return (
    <section
      id={SECTION_IDS.hero}
      className={styles.heroSection}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.heroMainGrid}>
        <Reveal variant="left" className={styles.heroLeft}>
          <h1 className={styles.heroHeadline}>
            {t('hero.headlineStart')}{' '}
            <span className={styles.heroHeadlineEm}>{t('hero.headlineEm')}</span>
          </h1>

          <p className={styles.heroDescription}>
            {t('hero.descriptionBefore')} <strong>{t('nav.brandName')}</strong>{' '}
            {t('hero.descriptionAfter')}
          </p>

          <div className={styles.heroButtonRow}>
            <motion.button
              type="button"
              className={sharedStyles.btnOrderNow}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenMembership(MEMBERSHIP_TIERS.VOLUNTEER)}
            >
              {t('hero.ctaJoin')}
            </motion.button>

            <motion.button
              type="button"
              className={sharedStyles.btnBookTable}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                onOpenDonation
                  ? onOpenDonation()
                  : onOpenMembership(MEMBERSHIP_TIERS.DONOR)
              }
            >
              {t('hero.ctaDonate')}
            </motion.button>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={120} className={styles.heroRight}>
          <motion.div
            className={styles.satellitePillTop}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>{t('hero.pillTop')}</span>
          </motion.div>

          <motion.div
            className={styles.focalCircle}
            whileHover={{ scale: 1.02 }}
            transition={SPRING_SOFT}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className={styles.focalContent}
                initial={{ opacity: 0, y: 14, scale: 0.95, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, scale: 0.95, filter: 'blur(4px)' }}
                transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
              >
                <div className={styles.circleGraphic} aria-hidden="true">
                  <MissionIcon iconId={current.iconId} size={28} />
                </div>
                <span className={styles.circleBadge}>{current.badge}</span>
                <h2 className={styles.circleTitle}>{current.title}</h2>
                <p className={styles.circleSubtext}>{current.subtext}</p>
                <div className={styles.circleStat}>{current.stat}</div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div
            className={styles.satellitePillBottom}
            animate={{ y: [-5, 1, -5] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>{t('hero.pillBottom')}</span>
          </motion.div>
        </Reveal>
      </div>

      <HeroCarouselRow
        missions={missions}
        activeMission={activeMission}
        onSelectMission={setActiveMission}
        testimonial={currentTestimonial}
      />
    </section>
  );
}
