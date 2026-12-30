import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useYoutubeLiveStatus } from '../../hooks/useYoutubeLiveStatus';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberCard.module.css';

export function MemberDailyWordBanner({ dailyWord, onSelectTab }) {
  const { t, i18n } = useTranslation();
  const { isLive, liveUrl } = useYoutubeLiveStatus();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';
  const verseText = dailyWord?.[lang] || t('memberSpace.overview.wordVerse');

  return (
    <motion.section
      className={styles.heroBanner}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className={styles.heroBannerContent}>
        <span className={styles.heroEyebrow}>
          <MemberSpaceIcon name="wordVision" size={14} />
          {t('memberSpace.overview.wordBadge')}
        </span>
        <p className={styles.heroVerse}>{verseText}</p>
      </div>

      <div className={styles.heroBannerActions}>
        <button
          type="button"
          className={styles.heroPrimaryBtn}
          onClick={() => onSelectTab('prayers')}
        >
          <MemberSpaceIcon name="prayerAction" size={16} />
          <span>{t('memberSpace.overview.wordCtaPrayer')}</span>
        </button>

        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={isLive ? styles.ytBtnLive : styles.ytBtnOffline}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className={styles.ytIcon} aria-hidden="true">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
          </svg>
          <span>{t('memberSpace.overview.wordCtaLive')}</span>
          <span className={isLive ? styles.ytStatusLive : styles.ytStatusOff}>
            {isLive ? t('memberSpace.overview.wordLiveOn') : t('memberSpace.overview.wordLiveOff')}
          </span>
        </a>
      </div>
    </motion.section>
  );
}
