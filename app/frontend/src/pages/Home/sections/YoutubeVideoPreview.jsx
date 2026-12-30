import styles from "./YoutubeSection.module.css";

/** Static "player" overlay shown before the video is launched. */
export function YoutubeVideoPreview({ video, title, hasRealId }) {
  return (
    <>
      {hasRealId && (
        <img
          src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
          alt={title}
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
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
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
  );
}
