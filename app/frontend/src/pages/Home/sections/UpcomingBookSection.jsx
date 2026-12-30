import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import bookImg from '../../../assets/Livres-LaGloire.webp';
import { Reveal } from '../../../components/common';
import { SECTION_IDS } from '../../../config/site';
import sharedStyles from '../HomePage.module.css';
import { UpcomingBooksList } from './UpcomingBooksList';
import { UpcomingNotifyForm } from './UpcomingNotifyForm';
import styles from './UpcomingBookSection.module.css';

export function UpcomingBookSection() {
  const { t } = useTranslation();
  const books = t('upcomingBook.books', { returnObjects: true });
  const [showNotifyForm, setShowNotifyForm] = useState(false);

  return (
    <section id={SECTION_IDS.upcoming} className={styles.section}>
      <div className={styles.bgLayer} aria-hidden="true">
        <img src={bookImg} alt="" className={styles.bgImage} loading="lazy" />
        <div className={styles.bgOverlay} />
      </div>

      <div className={styles.innerContainer}>
        <Reveal variant="left" className={styles.contentWrap}>
          <div className={styles.headerBlock}>
            <span className={styles.tag}>{t('upcomingBook.tag')}</span>
            <h2 className={styles.title}>
              {t('upcomingBook.titleStart')}{' '}
              <span className={styles.titleEm}>{t('upcomingBook.titleHighlight')}</span>
            </h2>
            <div className={styles.accentLine} aria-hidden="true" />
            <p className={styles.lead}>{t('upcomingBook.lead')}</p>
          </div>

          <UpcomingBooksList books={books} />

          <div className={styles.actionRow}>
            {showNotifyForm ? (
              <UpcomingNotifyForm onClose={() => setShowNotifyForm(false)} />
            ) : (
              <>
                <motion.button
                  type="button"
                  className={sharedStyles.btnOrderNow}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowNotifyForm(true)}
                >
                  {t('upcomingBook.notifyCta')}
                </motion.button>

                <span className={styles.releaseNote}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  {t('upcomingBook.releaseNote')}
                </span>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
