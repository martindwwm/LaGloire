import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Reveal,
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from '../../../components/common';
import { SECTION_IDS } from '../../../config/site';
import { MEMBERSHIP_TIERS } from '../../../utils/constants';
import { SPRING_SOFT } from '../../../utils/motion';
import { trackPointer } from '../../../utils/pointer';
import sharedStyles from '../HomePage.module.css';
import styles from './AboutSection.module.css';

export function AboutSection({ onOpenMembership }) {
  const { t } = useTranslation();
  const values = t('about.values', { returnObjects: true });

  return (
    <section id={SECTION_IDS.about} className={sharedStyles.section}>
      <div className={sharedStyles.container}>
        <SectionHeader
          tag={t('about.tag')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className={styles.aboutGrid}>
          <Reveal variant="left" delay={60} className={styles.aboutText}>
            <p className={styles.aboutLead}>
              {t('about.leadBefore')} <strong>{t('nav.brandName')}</strong>{' '}
              {t('about.leadAfter')}
            </p>
            <p className={styles.aboutParagraph}>{t('about.paragraph')}</p>
            <div>
              <motion.button
                type="button"
                className={sharedStyles.btnBookTable}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenMembership(MEMBERSHIP_TIERS.MEMBER)}
              >
                {t('about.cta')}
              </motion.button>
            </div>
          </Reveal>

          <StaggerGroup stagger={0.14} className={styles.aboutCards}>
            {values.map((val) => (
              <StaggerItem
                key={val.tag}
                variant="right"
                as="article"
                className={styles.valueCard}
                whileHover={{ x: 6 }}
                transition={SPRING_SOFT}
                onPointerMove={trackPointer}
              >
                <span className={styles.valueIndex}>{val.tag}</span>
                <h3 className={styles.valueTitle}>{val.title}</h3>
                <p className={styles.valueDesc}>{val.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
