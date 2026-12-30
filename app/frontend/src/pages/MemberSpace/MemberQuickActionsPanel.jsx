import { useTranslation } from 'react-i18next';
import bookImg from '../../assets/Livres-LaGloire.webp';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberSpaceTabs.module.css';

export function MemberQuickActionsPanel({ onSelectTab }) {
  const { t } = useTranslation();

  const actions = [
    {
      id: 'donations',
      options: { view: 'new' },
      icon: 'donations',
      title: t('memberSpace.overview.actionDonateTitle'),
      desc: t('memberSpace.overview.actionDonateDesc'),
    },
    {
      id: 'prayers',
      icon: 'prayerAction',
      title: t('memberSpace.overview.actionPrayerTitle'),
      desc: t('memberSpace.overview.actionPrayerDesc'),
    },
    {
      id: 'profile',
      icon: 'profile',
      title: t('memberSpace.overview.actionProfileTitle'),
      desc: t('memberSpace.overview.actionProfileDesc'),
    },
  ];

  return (
    <div className={styles.hubSection}>
      <h2 className={styles.panelTitle}>{t('memberSpace.overview.quickTitle')}</h2>
      <p className={styles.panelSubtitle}>{t('memberSpace.overview.quickSub')}</p>

      <div className={styles.quickActionList}>
        {actions.map((act) => (
          <button
            key={act.id}
            type="button"
            className={styles.quickActionBtn}
            onClick={() => onSelectTab(act.id, act.options)}
          >
            <span className={styles.quickActionIcon}>
              <MemberSpaceIcon name={act.icon} size={18} />
            </span>
            <div className={styles.quickActionText}>
              <strong>{act.title}</strong>
              <span>{act.desc}</span>
            </div>
            <span className={styles.quickArrow}>
              <MemberSpaceIcon name="arrowRight" size={18} />
            </span>
          </button>
        ))}
      </div>

      <button type="button" className={styles.bookPromoCard} onClick={() => onSelectTab('resources')}>
        <img src={bookImg} alt="" className={styles.bookPromoImg} />
        <div className={styles.bookPromoText}>
          <span className={styles.eventTag}>{t('memberSpace.overview.bookBadge')}</span>
          <strong>{t('memberSpace.overview.bookTitle')}</strong>
          <p>{t('memberSpace.overview.bookDesc')}</p>
        </div>
      </button>
    </div>
  );
}
