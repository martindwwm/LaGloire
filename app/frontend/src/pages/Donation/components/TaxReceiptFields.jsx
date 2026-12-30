import { useTranslation } from 'react-i18next';
import { DonorTextField } from './DonorTextField';
import styles from '../DonationPage.module.css';

export function TaxReceiptFields({ register, errors }) {
  const { t } = useTranslation();

  return (
    <div className={styles.rowTwoCols}>
      <DonorTextField
        id="donor-address"
        type="text"
        autoComplete="street-address"
        label={t('donationPage.addressLabel')}
        error={errors.address}
        placeholder={t('donationPage.addressPlaceholder')}
        registration={register('address', {
          required: t('donationPage.addressRequired'),
        })}
      />
      <DonorTextField
        id="donor-city"
        type="text"
        autoComplete="address-level2"
        label={t('donationPage.cityLabel')}
        error={errors.city}
        placeholder={t('donationPage.cityPlaceholder')}
        registration={register('city', {
          required: t('donationPage.cityRequired'),
        })}
      />
    </div>
  );
}
