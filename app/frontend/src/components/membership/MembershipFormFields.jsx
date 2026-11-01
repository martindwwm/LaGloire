import { useTranslation } from 'react-i18next';
import { FormField } from '../common';
import { cx } from '../../utils/cx';
import styles from './MembershipModal.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\s().-]{8,20}$/;

export function MembershipFormFields({ register, errors }) {
  const { t } = useTranslation();
  const options = t('membershipModal.options', { returnObjects: true });

  return (
    <>
      <FormField
        id="member-fullname"
        label={t('membershipModal.fullNameLabel')}
        error={errors.fullName?.message}
        className={styles.formGroup}
        labelClassName={styles.label}
        errorClassName={styles.errorText}
      >
        <input
          id="member-fullname"
          type="text"
          autoComplete="name"
          placeholder={t('membershipModal.fullNamePlaceholder')}
          aria-invalid={Boolean(errors.fullName)}
          className={cx(styles.input, errors.fullName && styles.inputError)}
          {...register('fullName', {
            required: t('membershipModal.fullNameRequired'),
            minLength: { value: 2, message: t('membershipModal.fullNameMin') },
          })}
        />
      </FormField>

      <FormField
        id="member-email"
        label={t('membershipModal.emailLabel')}
        error={errors.email?.message}
        className={styles.formGroup}
        labelClassName={styles.label}
        errorClassName={styles.errorText}
      >
        <input
          id="member-email"
          type="email"
          autoComplete="email"
          placeholder={t('membershipModal.emailPlaceholder')}
          aria-invalid={Boolean(errors.email)}
          className={cx(styles.input, errors.email && styles.inputError)}
          {...register('email', {
            required: t('membershipModal.emailRequired'),
            pattern: {
              value: EMAIL_PATTERN,
              message: t('membershipModal.emailInvalid'),
            },
          })}
        />
      </FormField>

      <FormField
        id="member-phone"
        label={t('membershipModal.phoneLabel')}
        error={errors.phone?.message}
        className={styles.formGroup}
        labelClassName={styles.label}
        errorClassName={styles.errorText}
      >
        <input
          id="member-phone"
          type="tel"
          autoComplete="tel"
          placeholder={t('membershipModal.phonePlaceholder')}
          aria-invalid={Boolean(errors.phone)}
          className={cx(styles.input, errors.phone && styles.inputError)}
          {...register('phone', {
            pattern: {
              value: PHONE_PATTERN,
              message: t('membershipModal.phoneInvalid'),
            },
          })}
        />
      </FormField>

      <FormField
        id="member-role"
        label={t('membershipModal.roleLabel')}
        error={errors.role?.message}
        className={styles.formGroup}
        labelClassName={styles.label}
        errorClassName={styles.errorText}
      >
        <select
          id="member-role"
          aria-invalid={Boolean(errors.role)}
          className={cx(styles.select, errors.role && styles.inputError)}
          {...register('role', {
            required: t('membershipModal.roleRequired'),
          })}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="member-motivation"
        label={t('membershipModal.motivationLabel')}
        error={errors.motivation?.message}
        className={styles.formGroup}
        labelClassName={styles.label}
        errorClassName={styles.errorText}
      >
        <textarea
          id="member-motivation"
          placeholder={t('membershipModal.motivationPlaceholder')}
          className={styles.textarea}
          {...register('motivation', {
            maxLength: {
              value: 1000,
              message: t('membershipModal.motivationMax'),
            },
          })}
        />
      </FormField>
    </>
  );
}
