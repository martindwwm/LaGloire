import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Reveal, SectionHeader } from '../../../components/common';
import { SECTION_IDS } from '../../../config/site';
import { scrollToElement } from '../../../utils/smoothScroll';
import sharedStyles from '../HomePage.module.css';
import { AboutValuesGrid } from './AboutValuesGrid';
import styles from './AboutSection.module.css';

export function AboutSection() {
  const { t } = useTranslation();
  const values = t('about.values', { returnObjects: true });

  const handleScrollToMembership = (event) => {
    event.preventDefault();
    const target = document.getElementById(SECTION_IDS.membership);
    if (target) scrollToElement(target);
  };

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
              <motion.a
                href={`#${SECTION_IDS.membership}`}
                className={sharedStyles.btnBookTable}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleScrollToMembership}
              >
                {t('about.cta')}
              </motion.a>
            </div>
          </Reveal>

          <AboutValuesGrid values={values} />
        </div>
      </div>
    </section>
  );
}
