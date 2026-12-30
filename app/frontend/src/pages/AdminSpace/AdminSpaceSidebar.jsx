import { useTranslation } from 'react-i18next';
import logoImg from '../../assets/LaGloire-removebg-preview.png';
import { cx } from '../../utils/cx';
import { MemberAvatar } from '../MemberSpace/MemberAvatar';
import styles from '../MemberSpace/MemberSpacePage.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

const TAB_IDS = ['overview', 'members', 'donations', 'messages', 'events', 'newsletter', 'account'];

export function AdminSpaceSidebar({
  user,
  activeTab,
  onSelectTab,
  onBackHome,
  onLogout,
  mobileOpen = false,
  onCloseMobile,
}) {
  const { t } = useTranslation();

  const handleSelect = (id) => {
    onSelectTab(id);
    onCloseMobile?.();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className={styles.drawerBackdrop}
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside className={cx(styles.sidebar, mobileOpen && styles.sidebarOpen)}>
        <div className={styles.sidebarBrand}>
          <img src={logoImg} alt="LaGloire de dieu" className={styles.brandLogo} />
          <div>
            <strong className={styles.brandTitle}>LaGloire de dieu</strong>
            <span className={styles.brandSub}>{t('adminSpace.eyebrow')}</span>
          </div>
          <button
            type="button"
            className={styles.drawerCloseBtn}
            onClick={onCloseMobile}
            aria-label={t('nav.closeMenu')}
          >
            <AdminSpaceIcon name="close" size={16} />
          </button>
        </div>

        <div className={styles.userSummary}>
          <MemberAvatar user={user} size="sm" />
          <div className={styles.userInfo}>
            <strong>{user.fullName}</strong>
            <span>{t('adminSpace.badge')}</span>
          </div>
        </div>

        <nav className={styles.sideNav} role="tablist">
          {TAB_IDS.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={cx(styles.navBtn, activeTab === id && styles.navBtnActive)}
              onClick={() => handleSelect(id)}
            >
              <span className={styles.navIcon}>
                <AdminSpaceIcon name={id} size={18} />
              </span>
              <span>{t(`adminSpace.tabs.${id}`)}</span>
            </button>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <button type="button" className={styles.ghostLink} onClick={onBackHome}>
            {t('adminSpace.backSiteBtn')}
          </button>
          <button type="button" className={styles.logoutBtn} onClick={onLogout}>
            <span className={styles.logoutIconWrap}>
              <AdminSpaceIcon name="logout" size={15} />
            </span>
            <span>{t('memberSpace.logoutBtn')}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
