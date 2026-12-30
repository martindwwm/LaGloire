import { useTranslation } from 'react-i18next';
import styles from '../DonationPage.module.css';

export function DonorPreferences({ register, setValue }) {
  const { t } = useTranslation();

  return (
    <div className={styles.checkboxRow}>
      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          className={styles.checkbox}
          {...register('wantsTaxReceipt')}
        />
        <span>{t('donationPage.taxReceiptLabel')}</span>
      </label>

      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          className={styles.checkbox}
          {...register('isAnonymous', {
            onChange: (e) => {
              if (e.target.checked) setValue('wantsTaxReceipt', false);
            },
          })}
        />
        <span>{t('donationPage.anonymousLabel')}</span>
      </label>
    </div>
  );
}
