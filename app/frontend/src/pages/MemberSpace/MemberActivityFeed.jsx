import { useTranslation } from 'react-i18next';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberSpaceTabs.module.css';

export function MemberActivityFeed({ items = [], onSelectTab }) {
  const { t } = useTranslation();

  return (
    <div className={styles.hubSection}>
      <h2 className={styles.panelTitle}>{t('memberSpace.overview.activityTitle')}</h2>
      <p className={styles.panelSubtitle}>{t('memberSpace.overview.activitySub')}</p>

      <div className={styles.activityList}>
        {items.slice(0, 3).map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.activityRow}
            onClick={() => item.targetTab && onSelectTab(item.targetTab)}
          >
            <div className={styles.activityIcon}>
              <MemberSpaceIcon name={item.icon} size={18} />
            </div>
            <div className={styles.activityInfo}>
              <strong>{item.title}</strong>
              <p>{item.body}</p>
            </div>
            <span className={styles.activityDate}>{item.date}</span>
          </button>
        ))}
      </div>

      <button type="button" className={styles.eventBanner} onClick={() => onSelectTab('resources')}>
        <span className={styles.eventTag}>
          <MemberSpaceIcon name="calendar" size={14} />
          {t('memberSpace.overview.eventBadge')}
        </span>
        <strong>{t('memberSpace.overview.eventTitle')}</strong>
        <p>{t('memberSpace.overview.eventDesc')}</p>
      </button>
    </div>
  );
}
