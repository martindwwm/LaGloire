import { useTranslation } from 'react-i18next';
import { Reveal } from '../../../components/common';
import styles from '../DonationPage.module.css';

export function DonationHeader({ onBackHome }) {
  const { t } = useTranslation();

  return (
    <Reveal variant="up" className={styles.headerBar}>
      <div className={styles.headerText}>
        <span className={styles.tag}>{t('donationPage.tag')}</span>
        <h1 className={styles.title}>{t('donationPage.title')}</h1>
        <p className={styles.subtitle}>{t('donationPage.subtitle')}</p>
      </div>
      <button type="button" className={styles.backButton} onClick={onBackHome}>
        {t('donationPage.backHome')}
      </button>
    </Reveal>
  );
}
