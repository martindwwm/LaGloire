import { useTranslation } from 'react-i18next';
import { Reveal } from '../../components/common';
import { TrustIcon } from './TrustIcon';
import styles from './DonationTrustBanner.module.css';

export function DonationTrustBanner() {
  const { t } = useTranslation();
  const trustItems = t('donationPage.trust', { returnObjects: true });

  return (
    <Reveal variant="up" delay={140} className={styles.trustGrid}>
      {trustItems.map((item) => (
        <div key={item.id} className={styles.trustCard}>
          <div className={styles.trustIconBox}>
            <TrustIcon id={item.id} />
          </div>
          <div className={styles.trustContent}>
            <h3 className={styles.trustTitle}>{item.title}</h3>
            <p className={styles.trustDesc}>{item.description}</p>
          </div>
        </div>
      ))}
    </Reveal>
  );
}
