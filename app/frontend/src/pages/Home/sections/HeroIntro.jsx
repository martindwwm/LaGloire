import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MEMBERSHIP_TIERS } from '../../../utils/constants';
import { EASE_OUT_EXPO } from '../../../utils/motion';
import sharedStyles from '../HomePage.module.css';
import styles from './HeroSection.module.css';

const BUTTON_MOTION = { whileHover: { y: -2, scale: 1.025 }, whileTap: { scale: 0.97 } };

function buildEnterMotion(delay, withBlur = false) {
  return {
    initial: {
      opacity: 0,
      y: 20,
      ...(withBlur ? { filter: 'blur(8px)' } : {}),
    },
    animate: {
      opacity: 1,
      y: 0,
      ...(withBlur ? { filter: 'blur(0px)' } : {}),
    },
    transition: { duration: 0.75, delay, ease: EASE_OUT_EXPO },
  };
}

/** Titre, accroche et boutons d'action du hero. */
export function HeroIntro({ onOpenMembership, onOpenDonation }) {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = !prefersReducedMotion;

  const handleDonate = () =>
    onOpenDonation ? onOpenDonation() : onOpenMembership(MEMBERSHIP_TIERS.DONOR);

  const buttonMotion = prefersReducedMotion ? {} : BUTTON_MOTION;

  return (
    <>
      <motion.h1
        className={styles.heroHeadline}
        {...(shouldAnimate ? buildEnterMotion(0.04, true) : {})}
      >
        {t('hero.headlineStart')}{' '}
        <span className={styles.heroHeadlineEm}>{t('hero.headlineEm')}</span>
      </motion.h1>

      <motion.p
        className={styles.heroDescription}
        {...(shouldAnimate ? buildEnterMotion(0.16, true) : {})}
      >
        {t('hero.descriptionBefore')} <strong>{t('nav.brandName')}</strong>{' '}
        {t('hero.descriptionAfter')}
      </motion.p>

      <motion.div
        className={styles.heroButtonRow}
        {...(shouldAnimate ? buildEnterMotion(0.28) : {})}
      >
        <motion.button
          type="button"
          className={sharedStyles.btnOrderNow}
          onClick={() => onOpenMembership(MEMBERSHIP_TIERS.VOLUNTEER)}
          {...buttonMotion}
        >
          {t('hero.ctaJoin')}
        </motion.button>
        <motion.button
          type="button"
          className={styles.heroSecondaryBtn}
          onClick={handleDonate}
          {...buttonMotion}
        >
          {t('hero.ctaDonate')}
        </motion.button>
      </motion.div>
    </>
  );
}
