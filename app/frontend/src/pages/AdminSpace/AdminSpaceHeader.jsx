import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../../components/layout/Navbar/LanguageSwitcher';
import styles from '../MemberSpace/MemberSpacePage.module.css';
import { AdminNotificationsBell } from './AdminNotificationsBell';
import { AdminSpaceIcon } from './AdminSpaceIcon';

export function AdminSpaceHeader({
  fullName,
  activeTab,
  notifications,
  onSelectNotification,
  onRefresh,
  onOpenMobileMenu,
}) {
  const { t } = useTranslation();

  return (
    <header className={styles.topbar}>
      <div className={styles.topbarLeft}>
        <button
          type="button"
          className={styles.mobileMenuBtn}
          onClick={onOpenMobileMenu}
          aria-label={t('nav.openMenu')}
        >
          <AdminSpaceIcon name="menu" size={20} />
        </button>
        <div>
          <span className={styles.eyebrow}>{t(`adminSpace.tabs.${activeTab}`)}</span>
          <h1 className={styles.title}>
            {t('adminSpace.title')} <span>{fullName}</span>
          </h1>
        </div>
      </div>

      <div className={styles.topbarRight}>
        <button type="button" className={styles.topGiveBtn} onClick={onRefresh}>
          <AdminSpaceIcon name="refresh" size={15} />
          <span>{t('adminSpace.refreshBtn')}</span>
        </button>

        <LanguageSwitcher />
        <AdminNotificationsBell
          notifications={notifications}
          onSelectNotification={onSelectNotification}
        />

        <div className={styles.onlineBadge}>
          <AdminSpaceIcon name="admin" size={14} />
          <span>{t('adminSpace.badge')}</span>
        </div>
      </div>
    </header>
  );
}
