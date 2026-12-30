import { useTranslation } from "react-i18next";
import { StaggerItem } from "../../../components/common";
import { SITE } from "../../../config/site";
import { SPRING_SOFT } from "../../../utils/motion";
import { YoutubeVideoPreview } from "./YoutubeVideoPreview";
import styles from "./YoutubeSection.module.css";

const IFRAME_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";

export function YoutubeVideoCard({ video, isEnglish, isPlaying, onPlay }) {
  const { t } = useTranslation();
  const hasRealId = Boolean(video.youtubeId);
  const displayTitle = isEnglish && video.titleEn ? video.titleEn : video.title;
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
        style={{ cursor: hasRealId ? "pointer" : "default" }}
      >
        {isPlaying && hasRealId ? (
          <iframe
            className={styles.iframePlayer}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
            title={displayTitle}
            allow={IFRAME_ALLOW}
            allowFullScreen
          />
        ) : (
          <YoutubeVideoPreview
            video={video}
            title={displayTitle}
            hasRealId={hasRealId}
          />
        )}
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.videoTitle}>{displayTitle}</h3>
        <div className={styles.cardFooter}>
          <span className={styles.channelName}>
            {t("youtube.channelHandle")}
          </span>
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.watchLink}
          >
            {t("youtube.watchCta")}
          </a>
        </div>
      </div>
    </StaggerItem>
  );
}
