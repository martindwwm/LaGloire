import { useTranslation } from 'react-i18next';
import { Button } from '../common';
import styles from './MembershipModal.module.css';

export function MembershipSuccess({ data, onClose, onOpenMemberSpace }) {
  const { t } = useTranslation();
  const roleNames = t('membershipModal.roleNames', { returnObjects: true });

  return (
    <div className={styles.successBox}>
      <div className={styles.successIcon} aria-hidden="true">
        ✓
      </div>
      <h3 className={styles.successTitle}>{t('membershipModal.successHeading')}</h3>
      <p className={styles.successText}>
        {t('membershipModal.successThankYou')} <strong>{data.fullName}</strong> !{' '}
        {t('membershipModal.successBodyMiddle')}{' '}
        <strong>{roleNames[data.role] || data.role}</strong>{' '}
        {t('membershipModal.successBodyEnd')}{' '}
        <code className={styles.emailCode}>{data.email}</code>.
      </p>

      <div className={styles.profileActions}>
        {onOpenMemberSpace && (
          <Button variant="primary" onClick={onOpenMemberSpace}>
            {t('memberSpace.openSpaceBtn')}
          </Button>
        )}
        <Button variant="secondary" onClick={onClose}>
          {t('common.close')}
        </Button>
      </div>
    </div>
  );
}
