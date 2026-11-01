import { useTranslation } from 'react-i18next';
import { SITE } from '../../../config/site';
import { useYoutubeLiveStatus } from '../../../hooks/useYoutubeLiveStatus';
import { cx } from '../../../utils/cx';
import styles from './Navbar.module.css';

export function YoutubeLiveBadge() {
  const { t } = useTranslation();
  const { isLive, liveUrl } = useYoutubeLiveStatus();
  const targetUrl =
    liveUrl && liveUrl !== 'https://www.youtube.com'
      ? liveUrl
      : SITE.youtubeUrl;

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isLive ? t('nav.liveOnAria') : t('nav.liveOffAria')}
      title={isLive ? t('nav.liveOnAria') : t('nav.liveOffAria')}
      className={cx(
        styles.liveBadge,
        isLive ? styles.liveBadgeActive : styles.liveBadgeOffline
      )}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={styles.youtubeIcon}
        aria-hidden="true"
      >
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
      </svg>
      <span className={styles.liveLabel}>
        {isLive ? t('nav.liveOn') : t('nav.liveOff')}
      </span>
    </a>
  );
}
