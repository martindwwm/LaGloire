import { useTranslation } from 'react-i18next';
import logoImg from '../../assets/LaGloire-removebg-preview.png';
import { cx } from '../../utils/cx';
import { MemberAvatar } from './MemberAvatar';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberSpacePage.module.css';

const NAV_IDS = ['overview', 'donations', 'prayers', 'resources', 'profile', 'security'];

export function MemberSpaceSidebar({
  user,
  activeTab,
  onSelectTab,
  onOpenDonation,
  onBackHome,
  onLogout,
  mobileOpen = false,
  onCloseMobile,
}) {
  const { t } = useTranslation();
  const roleNames = t('membershipModal.roleNames', { returnObjects: true }) || {};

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
          <img src={logoImg} alt="La Gloire" className={styles.brandLogo} />
          <div>
            <strong className={styles.brandTitle}>La Gloire</strong>
            <span className={styles.brandSub}>{t('memberSpace.eyebrow')}</span>
          </div>
          <button
            type="button"
            className={styles.drawerCloseBtn}
            onClick={onCloseMobile}
            aria-label={t('nav.closeMenu')}
          >
            <MemberSpaceIcon name="close" size={16} />
          </button>
        </div>

        <div className={styles.userSummary}>
          <MemberAvatar user={user} size="sm" />
          <div className={styles.userInfo}>
            <strong>{user.fullName}</strong>
            <span>{roleNames[user.role] || user.role}</span>
          </div>
        </div>

        <nav className={styles.sideNav} role="tablist">
          {NAV_IDS.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={cx(styles.navBtn, activeTab === id && styles.navBtnActive)}
              onClick={() => handleSelect(id)}
            >
              <span className={styles.navIcon}>
                <MemberSpaceIcon name={id} size={18} />
              </span>
              <span>{t(`memberSpace.tabs.${id}`)}</span>
            </button>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <button
            type="button"
            className={styles.donateBtn}
            onClick={() => {
              onOpenDonation();
              onCloseMobile?.();
            }}
          >
            <MemberSpaceIcon name="donations" size={16} />
            <span>{t('memberSpace.newDonationBtn')}</span>
          </button>
          <button type="button" className={styles.ghostLink} onClick={onBackHome}>
            {t('memberSpace.backHome')}
          </button>
          <button type="button" className={styles.logoutBtn} onClick={onLogout}>
            <span className={styles.logoutIconWrap}>
              <MemberSpaceIcon name="logout" size={15} />
            </span>
            <span>{t('memberSpace.logoutBtn')}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
