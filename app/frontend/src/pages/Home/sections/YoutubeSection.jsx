import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SectionHeader, StaggerGroup } from "../../../components/common";
import { SECTION_IDS } from "../../../config/site";
import { useYoutubeVideos } from "../../../hooks/useYoutubeVideos";
import { YoutubeChannelBanner } from "./YoutubeChannelBanner";
import { YoutubeVideoCard } from "./YoutubeVideoCard";
import styles from "./YoutubeSection.module.css";

const VIDEO_COUNT = 6;

export function YoutubeSection() {
  const { t, i18n } = useTranslation();
  const isEnglish = (i18n.resolvedLanguage || i18n.language || "fr").startsWith(
    "en",
  );
  const [playingId, setPlayingId] = useState(null);
  const fallbackVideos = t("youtube.videos", { returnObjects: true });
  const videos = useYoutubeVideos(fallbackVideos, VIDEO_COUNT, isEnglish);

  return (
    <section id={SECTION_IDS.youtube} className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          tag={t("youtube.tag")}
          title={t("youtube.title")}
          subtitle={t("youtube.subtitle")}
        />

        <StaggerGroup
          key={videos.map((v) => v.youtubeId || v.id).join("-")}
          stagger={0.1}
          className={styles.videoGrid}
        >
          {videos.map((video) => (
            <YoutubeVideoCard
              key={video.id}
              video={video}
              isEnglish={isEnglish}
              isPlaying={playingId === video.id}
              onPlay={setPlayingId}
            />
          ))}
        </StaggerGroup>

        <YoutubeChannelBanner />
      </div>
    </section>
  );
}
