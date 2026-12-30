import { useTranslation } from 'react-i18next';
import { FormField } from '../../../components/common';
import { PRAYER_MAX_LENGTH } from '../donationHelpers';
import styles from '../DonationPage.module.css';

export function PrayerIntentionField({ register, errors }) {
  const { t } = useTranslation();

  return (
    <FormField
      id="donor-prayer"
      label={t('donationPage.prayerLabel')}
      error={errors.prayerIntention?.message}
      className={styles.formGroup}
      labelClassName={styles.label}
      errorClassName={styles.errorText}
    >
      <textarea
        id="donor-prayer"
        placeholder={t('donationPage.prayerPlaceholder')}
        className={styles.textarea}
        {...register('prayerIntention', {
          maxLength: {
            value: PRAYER_MAX_LENGTH,
            message: t('donationPage.prayerMax'),
          },
        })}
      />
    </FormField>
  );
}
