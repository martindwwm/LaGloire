import { useTranslation } from 'react-i18next';
import styles from './AdminOverview.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

export function AdminHeroBanner({ data, onSelectTab }) {
  const { t } = useTranslation();
  const stats = data?.stats || {};
  const unverifiedDonations = (data?.donations || []).filter(
    (d) => d.status !== 'verified' && d.status !== 'paid'
  ).length;

  return (
    <section className={styles.heroBanner}>
      <div className={styles.heroLeft}>
        <span className={styles.heroEyebrow}>
          <AdminSpaceIcon name="admin" size={14} />
          {t('adminSpace.overview.heroBadge')}
        </span>
        <p className={styles.heroText}>
          {t('adminSpace.overview.heroSummary', {
            members: stats.memberCount || 0,
            pending: stats.pendingMessageCount || 0,
            unverified: unverifiedDonations,
          })}
        </p>
      </div>

      <div className={styles.heroActions}>
        <button type="button" className={styles.heroBtnPrimary} onClick={() => onSelectTab('messages')}>
          <AdminSpaceIcon name="messages" size={15} />
          <span>{t('adminSpace.overview.quickMessages')}</span>
        </button>
        <button type="button" className={styles.heroBtnGhost} onClick={() => onSelectTab('donations')}>
          <AdminSpaceIcon name="donations" size={15} />
          <span>{t('adminSpace.overview.quickDonations')}</span>
        </button>
        <button type="button" className={styles.heroBtnGhost} onClick={() => onSelectTab('members')}>
          <AdminSpaceIcon name="members" size={15} />
          <span>{t('adminSpace.overview.quickMembers')}</span>
        </button>
      </div>
    </section>
  );
}
