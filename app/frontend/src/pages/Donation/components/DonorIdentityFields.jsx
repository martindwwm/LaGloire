import { useTranslation } from 'react-i18next';
import { EMAIL_PATTERN, PHONE_PATTERN } from '../donationHelpers';
import { DonorTextField } from './DonorTextField';
import styles from '../DonationPage.module.css';

export function DonorIdentityFields({ register, errors, isAnonymous }) {
  const { t } = useTranslation();

  return (
    <>
      <div className={styles.rowTwoCols}>
        <DonorTextField
          id="donor-fullname"
          type="text"
          autoComplete="name"
          label={`${t('donationPage.fullNameLabel')} ${!isAnonymous ? '*' : ''}`}
          error={errors.fullName}
          disabled={isAnonymous}
          placeholder={
            isAnonymous
              ? t('donationPage.anonymousDonor')
              : t('donationPage.fullNamePlaceholder')
          }
          registration={register('fullName', {
            validate: (value) => {
              if (isAnonymous) return true;
              if (!value || value.trim().length < 2) {
                return t('donationPage.fullNameRequired');
              }
              return true;
            },
          })}
        />
        <DonorTextField
          id="donor-phone"
          type="tel"
          autoComplete="tel"
          label={t('donationPage.phoneLabel')}
          error={errors.phone}
          placeholder={t('donationPage.phonePlaceholder')}
          registration={register('phone', {
            pattern: { value: PHONE_PATTERN, message: t('donationPage.phoneInvalid') },
          })}
        />
      </div>

      <DonorTextField
        id="donor-email"
        type="email"
        autoComplete="email"
        label={t('donationPage.emailLabel')}
        error={errors.email}
        placeholder={t('donationPage.emailPlaceholder')}
        registration={register('email', {
          required: t('donationPage.emailRequired'),
          pattern: { value: EMAIL_PATTERN, message: t('donationPage.emailInvalid') },
        })}
      />
    </>
  );
}
