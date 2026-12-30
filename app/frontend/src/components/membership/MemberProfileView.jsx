import { useTranslation } from 'react-i18next';
import { Button } from '../common';
import styles from './MembershipModal.module.css';

export function MemberProfileView({ user, onLogout, onClose, onOpenMemberSpace }) {
  const { t } = useTranslation();
  const roleNames = t('membershipModal.roleNames', { returnObjects: true });

  const handleGoToSpace = () => {
    onClose();
    onOpenMemberSpace?.();
  };

  return (
    <div className={styles.successBox}>
      <div className={styles.successIcon} aria-hidden="true">
        ✓
      </div>
      <h3 className={styles.successTitle}>{user.fullName}</h3>
      <p className={styles.successText}>
        {t('membershipModal.profileRoleLabel')}{' '}
        <strong>{roleNames[user.role] || user.role}</strong> —{' '}
        <span>{t('membershipModal.profileStatusActive')}</span>
      </p>
      <p className={styles.successText}>
        <code className={styles.emailCode}>{user.email}</code>
      </p>

      <div className={styles.profileActions}>
        <Button variant="primary" onClick={handleGoToSpace}>
          {t('memberSpace.openSpaceBtn')}
        </Button>
        <Button variant="secondary" onClick={onLogout}>
          {t('membershipModal.logoutBtn')}
        </Button>
      </div>
    </div>
  );
}
