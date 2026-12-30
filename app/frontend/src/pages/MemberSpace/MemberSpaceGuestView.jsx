import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common';
import styles from './MemberSpacePage.module.css';

export function MemberSpaceGuestView({ onOpenMembership, onBackHome }) {
  const { t } = useTranslation();

  return (
    <section className={styles.page}>
      <div className={styles.container}>
        <div className={styles.guestCard}>
          <span className={styles.eyebrow}>{t('memberSpace.eyebrow')}</span>
          <h1 className={styles.title}>{t('membershipModal.titleLogin')}</h1>
          <p className={styles.subtitle}>{t('memberSpace.subtitle')}</p>
          <div className={styles.guestActions}>
            <Button variant="primary" onClick={() => onOpenMembership()}>
              {t('membershipModal.tabLogin')} / {t('membershipModal.tabRegister')}
            </Button>
            <Button variant="secondary" onClick={onBackHome}>
              {t('memberSpace.backHome')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
