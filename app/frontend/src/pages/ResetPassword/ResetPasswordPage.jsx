import { KeyRound, ShieldAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button, FormField, PasswordInput, PasswordStrengthMeter } from '../../components/common';
import { cx } from '../../utils/cx';
import { useResetPassword } from './useResetPassword';
import styles from './ResetPasswordPage.module.css';

export function ResetPasswordPage({ onSuccess, onBackHome, onRequestNewLink }) {
  const { t } = useTranslation();
  const k = (key) => t(`resetPasswordPage.${key}`);
  const {
    status,
    accountMeta,
    register,
    watch,
    errors,
    isSubmitting,
    serverError,
    validatePassword,
    onSubmit,
  } = useResetPassword(onSuccess);

  const watchedPassword = watch('password');

  if (status === 'verifying') {
    return (
      <section className={styles.page}>
        <div className={styles.card}>
          <div className={styles.stateBox}>
            <p className={styles.subtitle}>{k('verifying')}</p>
          </div>
        </div>
      </section>
    );
  }

  if (status === 'invalid') {
    return (
      <section className={styles.page}>
        <div className={styles.card}>
          <div className={styles.stateBox}>
            <div className={styles.stateIcon} aria-hidden="true">
              <ShieldAlert size={24} />
            </div>
            <h1 className={styles.title}>{k('invalidTitle')}</h1>
            <p className={styles.subtitle}>{k('invalidText')}</p>
            <div className={styles.actionsRow}>
              <Button variant="primary" onClick={onRequestNewLink}>
                {k('requestNewBtn')}
              </Button>
              <Button variant="secondary" onClick={onBackHome}>
                {k('backHomeBtn')}
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>
            <KeyRound size={14} aria-hidden="true" />
            {k('eyebrow')}
          </span>
          <h1 className={styles.title}>{k('title')}</h1>
          <p className={styles.subtitle}>{k('subtitle')}</p>
        </div>

        {accountMeta.email && (
          <div className={styles.accountPill}>
            <span>{k('accountFor')}</span>
            <strong>{accountMeta.email}</strong>
          </div>
        )}

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          {serverError && (
            <div className={styles.serverError} role="alert">
              {serverError}
            </div>
          )}

          <FormField
            id="reset-new-password"
            label={k('newPasswordLabel')}
            error={errors.password?.message}
            className={styles.fieldGroup}
            labelClassName={styles.label}
            errorClassName={styles.errorText}
          >
            <PasswordInput
              id="reset-new-password"
              autoComplete="new-password"
              placeholder={k('newPasswordPlaceholder')}
              className={cx(styles.input, errors.password && styles.inputError)}
              {...register('password', {
                required: t('membershipModal.passwordRequired'),
                validate: validatePassword,
              })}
            />
            <PasswordStrengthMeter
              password={watchedPassword}
              email={accountMeta.email}
              fullName={accountMeta.fullName}
            />
          </FormField>

          <FormField
            id="reset-confirm-password"
            label={k('confirmPasswordLabel')}
            error={errors.confirmPassword?.message}
            className={styles.fieldGroup}
            labelClassName={styles.label}
            errorClassName={styles.errorText}
          >
            <PasswordInput
              id="reset-confirm-password"
              autoComplete="new-password"
              placeholder={k('confirmPasswordPlaceholder')}
              className={cx(styles.input, errors.confirmPassword && styles.inputError)}
              {...register('confirmPassword', {
                required: t('membershipModal.passwordRequired'),
                validate: (val) => val === watchedPassword || k('mismatchError'),
              })}
            />
          </FormField>

          <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
            {k('submitBtn')}
          </Button>
        </form>
      </div>
    </section>
  );
}
