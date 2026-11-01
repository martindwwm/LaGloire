import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../../components/common';
import { cx } from '../../../utils/cx';
import { EASE_OUT_EXPO, SPRING_SNAPPY } from '../../../utils/motion';
import { MissionIcon } from './MissionIcon';
import styles from './HeroCarouselRow.module.css';

export function HeroCarouselRow({
  missions,
  activeMission,
  onSelectMission,
  testimonial,
}) {
  const { t } = useTranslation();

  return (
    <Reveal variant="up" delay={180} className={styles.heroBottomRow}>
      <div
        className={styles.carouselPills}
        role="tablist"
        aria-label={t('hero.tabsAria')}
      >
        {missions.map((mission, index) => {
          const isActive = activeMission === index;
          return (
            <motion.button
              key={mission.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={cx(styles.miniCard, isActive && styles.miniCardActive)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelectMission(index)}
              title={`${t('hero.tabTitlePrefix')} ${mission.title}`}
            >
              {isActive && (
                <motion.span
                  layoutId="active-mission-pill"
                  className={styles.activeMissionOutline}
                  transition={SPRING_SNAPPY}
                />
              )}
              <div className={styles.miniCardCircle} aria-hidden="true">
                <MissionIcon iconId={mission.iconId} size={18} />
              </div>
              <span className={styles.miniCardLabel}>{mission.short}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={testimonial.id}
          id="temoignages"
          className={styles.testimonialSnippet}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
        >
          <div className={styles.testiAvatar} aria-hidden="true">
            {testimonial.initials}
          </div>
          <div className={styles.testiDivider} aria-hidden="true" />
          <div>
            <p className={styles.testiText}>&ldquo;{testimonial.quote}&rdquo;</p>
            <span className={styles.testiAuthor}>{testimonial.author}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </Reveal>
  );
}
