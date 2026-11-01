import { useTranslation } from 'react-i18next';
import { StaggerItem } from '../../../components/common';
import { SITE } from '../../../config/site';
import { SPRING_SOFT } from '../../../utils/motion';
import styles from './YoutubeSection.module.css';

export function YoutubeVideoCard({
  video,
  isEnglish,
  isPlaying,
  onPlay,
}) {
  const { t } = useTranslation();
  const hasRealId = Boolean(video.youtubeId);
  const displayTitle =
    isEnglish && video.titleEn ? video.titleEn : video.title;
  const videoUrl = hasRealId
    ? `https://www.youtube.com/watch?v=${video.youtubeId}`
    : SITE.youtubeUrl;

  return (
    <StaggerItem
      variant="up"
      as="article"
      className={styles.videoCard}
      whileHover={{ y: -6 }}
      transition={SPRING_SOFT}
    >
      <div
        className={styles.videoScreen}
        onClick={() => hasRealId && onPlay(video.id)}
        style={{ cursor: hasRealId ? 'pointer' : 'default' }}
      >
        {isPlaying && hasRealId ? (
          <iframe
            className={styles.iframePlayer}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
            title={displayTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            {hasRealId && (
              <img
                src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt={displayTitle}
                className={styles.thumbImage}
                loading="lazy"
              />
            )}
            <div className={styles.screenTopBar}>
              <span className={styles.categoryBadge}>{video.category}</span>
              <span className={styles.hdTag}>HD</span>
            </div>

            <div className={styles.playCenter} aria-hidden="true">
              <div className={styles.playButton}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            <div className={styles.playerBar} aria-hidden="true">
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} />
              </div>
              <div className={styles.playerMetaRow}>
                <span>▶ 00:00</span>
                <span>{video.duration}</span>
              </div>
            </div>
          </>
        )}
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.videoTitle}>{displayTitle}</h3>
        <div className={styles.cardFooter}>
          <span className={styles.channelName}>
            {t('youtube.channelHandle')}
          </span>
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.watchLink}
          >
            {t('youtube.watchCta')}
          </a>
        </div>
      </div>
    </StaggerItem>
  );
}
