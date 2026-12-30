import { useTranslation } from 'react-i18next';
import { DonorIdentityFields } from './components/DonorIdentityFields';
import { DonorPreferences } from './components/DonorPreferences';
import { PrayerIntentionField } from './components/PrayerIntentionField';
import { TaxReceiptFields } from './components/TaxReceiptFields';
import styles from './DonationPage.module.css';

export function DonationRightColumn({
  register,
  setValue,
  errors,
  wantsTaxReceipt,
  isAnonymous,
}) {
  const { t } = useTranslation();

  return (
    <div className={styles.columnRight}>
      <span className={styles.sectionLabel}>
        {t('donationPage.step4Title')}
      </span>

      <DonorIdentityFields
        register={register}
        errors={errors}
        isAnonymous={isAnonymous}
      />
      <DonorPreferences register={register} setValue={setValue} />

      {wantsTaxReceipt && !isAnonymous && (
        <TaxReceiptFields register={register} errors={errors} />
      )}

      <PrayerIntentionField register={register} errors={errors} />
    </div>
  );
}
