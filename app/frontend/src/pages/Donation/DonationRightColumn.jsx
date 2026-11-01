import { useTranslation } from 'react-i18next';
import { FormField } from '../../components/common';
import { cx } from '../../utils/cx';
import styles from './DonationPage.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\s().-]{8,20}$/;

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

      <div className={styles.rowTwoCols}>
        <FormField
          id="donor-fullname"
          label={`${t('donationPage.fullNameLabel')} ${!isAnonymous ? '*' : ''}`}
          error={errors.fullName?.message}
          className={styles.formGroup}
          labelClassName={styles.label}
          errorClassName={styles.errorText}
        >
          <input
            id="donor-fullname"
            type="text"
            autoComplete="name"
            disabled={isAnonymous}
            placeholder={
              isAnonymous
                ? t('donationPage.anonymousDonor')
                : t('donationPage.fullNamePlaceholder')
            }
            aria-invalid={Boolean(errors.fullName)}
            className={cx(styles.input, errors.fullName && styles.inputError)}
            {...register('fullName', {
              validate: (value) => {
                if (isAnonymous) return true;
                if (!value || value.trim().length < 2) {
                  return t('donationPage.fullNameRequired');
                }
                return true;
              },
            })}
          />
        </FormField>

        <FormField
          id="donor-phone"
          label={t('donationPage.phoneLabel')}
          error={errors.phone?.message}
          className={styles.formGroup}
          labelClassName={styles.label}
          errorClassName={styles.errorText}
        >
          <input
            id="donor-phone"
            type="tel"
            autoComplete="tel"
            placeholder={t('donationPage.phonePlaceholder')}
            aria-invalid={Boolean(errors.phone)}
            className={cx(styles.input, errors.phone && styles.inputError)}
            {...register('phone', {
              pattern: {
                value: PHONE_PATTERN,
                message: t('donationPage.phoneInvalid'),
              },
            })}
          />
        </FormField>
      </div>

      <FormField
        id="donor-email"
        label={t('donationPage.emailLabel')}
        error={errors.email?.message}
        className={styles.formGroup}
        labelClassName={styles.label}
        errorClassName={styles.errorText}
      >
        <input
          id="donor-email"
          type="email"
          autoComplete="email"
          placeholder={t('donationPage.emailPlaceholder')}
          aria-invalid={Boolean(errors.email)}
          className={cx(styles.input, errors.email && styles.inputError)}
          {...register('email', {
            required: t('donationPage.emailRequired'),
            pattern: {
              value: EMAIL_PATTERN,
              message: t('donationPage.emailInvalid'),
            },
          })}
        />
      </FormField>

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

      {wantsTaxReceipt && !isAnonymous && (
        <div className={styles.rowTwoCols}>
          <FormField
            id="donor-address"
            label={t('donationPage.addressLabel')}
            error={errors.address?.message}
            className={styles.formGroup}
            labelClassName={styles.label}
            errorClassName={styles.errorText}
          >
            <input
              id="donor-address"
              type="text"
              autoComplete="street-address"
              placeholder={t('donationPage.addressPlaceholder')}
              aria-invalid={Boolean(errors.address)}
              className={cx(styles.input, errors.address && styles.inputError)}
              {...register('address', {
                required: t('donationPage.addressRequired'),
              })}
            />
          </FormField>

          <FormField
            id="donor-city"
            label={t('donationPage.cityLabel')}
            error={errors.city?.message}
            className={styles.formGroup}
            labelClassName={styles.label}
            errorClassName={styles.errorText}
          >
            <input
              id="donor-city"
              type="text"
              autoComplete="address-level2"
              placeholder={t('donationPage.cityPlaceholder')}
              aria-invalid={Boolean(errors.city)}
              className={cx(styles.input, errors.city && styles.inputError)}
              {...register('city', {
                required: t('donationPage.cityRequired'),
              })}
            />
          </FormField>
        </div>
      )}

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
              value: 1000,
              message: t('donationPage.prayerMax'),
            },
          })}
        />
      </FormField>
    </div>
  );
}
