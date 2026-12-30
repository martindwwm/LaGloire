import { useTranslation } from 'react-i18next';
import bookImg from '../../assets/Livres-LaGloire.webp';
import { SITE } from '../../config/site';
import { useYoutubeVideos } from '../../hooks/useYoutubeVideos';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberSpaceTabs.module.css';

export function MemberResourcesTab({ events = [] }) {
  const { t, i18n } = useTranslation();
  const fallbackVideos = t('youtube.videos', { returnObjects: true }) || [];
  const videos = useYoutubeVideos(fallbackVideos, 3, i18n.resolvedLanguage === 'en');

  return (
    <div className={styles.splitStack}>
      {events.length > 0 && (
        <section className={styles.panelCard}>
          <h2 className={styles.panelTitle}>{t('adminSpace.events.listTitle')}</h2>
          <div className={styles.messageList}>
            {events.map((ev) => (
              <article key={ev.id} className={styles.messageItem}>
                <div className={styles.messageHeader}>
                  <div>
                    <strong>{ev.title}</strong> ·{' '}
                    <span className={styles.messageDate}>
                      {ev.eventDate} · {ev.location}
                    </span>
                  </div>
                  {ev.linkUrl && (
                    <a
                      href={ev.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.linkBtn}
                    >
                      <span>{t('memberSpace.overview.joinEventBtn')}</span>
                      <MemberSpaceIcon name="arrowRight" size={14} />
                    </a>
                  )}
                </div>
                <p className={styles.messageBody}>{ev.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className={styles.panelCard}>
        <div className={styles.panelHeader}>
          <div>
            <h2 className={styles.panelTitle}>{t('memberSpace.resources.videosTitle')}</h2>
            <p className={styles.panelSubtitle}>{t('memberSpace.resources.videosSub')}</p>
          </div>
          <a href={SITE.youtubeUrl} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
            <span>{t('memberSpace.resources.channelBtn')}</span>
            <MemberSpaceIcon name="arrowRight" size={14} />
          </a>
        </div>

        <div className={styles.resourceVideoGrid}>
          {videos.map((v) => (
            <a
              key={v.id || v.youtubeId}
              href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.resourceVideoCard}
            >
              <img
                src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                alt={v.title}
                className={styles.resourceVideoThumb}
              />
              <div className={styles.resourceVideoBody}>
                <span className={styles.eventTag}>{v.category || 'YouTube'}</span>
                <strong>{v.title}</strong>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.panelCard}>
        <div className={styles.bookPromoCard}>
          <img src={bookImg} alt="" className={styles.bookPromoImg} />
          <div className={styles.bookPromoText}>
            <span className={styles.eventTag}>{t('memberSpace.overview.bookBadge')}</span>
            <strong>{t('memberSpace.overview.bookTitle')}</strong>
            <p>{t('memberSpace.overview.bookDesc')}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
