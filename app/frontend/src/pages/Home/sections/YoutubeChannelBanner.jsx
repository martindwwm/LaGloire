import { useTranslation } from "react-i18next";
import { Reveal } from "../../../components/common";
import { SITE } from "../../../config/site";
import styles from "./YoutubeSection.module.css";

export function YoutubeChannelBanner() {
  const { t } = useTranslation();

  return (
    <Reveal variant="up" delay={140} className={styles.channelBanner}>
      <div className={styles.bannerLeft}>
        <span className={styles.ytPlayEmblem} aria-hidden="true">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <div className={styles.bannerMeta}>
          <div className={styles.bannerTopRow}>
            <span className={styles.bannerTitle}>
              {t("youtube.bannerTitle")}
            </span>
            <span className={styles.handlePill}>
              {t("youtube.channelHandle")}
            </span>
            <span className={styles.subscribersPill}>
              {t("youtube.subscribersBadge")}
            </span>
          </div>
          <p className={styles.bannerSub}>{t("youtube.bannerSub")}</p>
        </div>
      </div>

      <a
        href={SITE.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.subscribeBtn}
      >
        {t("youtube.subscribeBtn")}
      </a>
    </Reveal>
  );
}
