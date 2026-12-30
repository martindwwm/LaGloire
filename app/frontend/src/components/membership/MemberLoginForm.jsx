import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import { Button, PasswordInput } from '../common';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { MembershipField } from './MembershipField';
import { EMAIL_PATTERN } from './membershipFormConfig';
import { useMemberLogin } from './useMemberLogin';
import styles from './MembershipModal.module.css';

export function MemberLoginForm({ onSuccess }) {
  const { t } = useTranslation();
  const k = (key) => t(`membershipModal.${key}`);
  const [showForgot, setShowForgot] = useState(false);
  const { register, errors, isSubmitting, serverError, onSubmit } = useMemberLogin(onSuccess);

  if (showForgot) {
    return <ForgotPasswordForm onBackToLogin={() => setShowForgot(false)} />;
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <p className={styles.introText}>{k('loginIntro')}</p>
      {serverError && (
        <div className={styles.serverError} role="alert">
          {serverError}
        </div>
      )}

      <div className={styles.fieldsGrid}>
        <MembershipField id="login-email" label={k('emailLabel')} error={errors.email?.message}>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder={k('emailPlaceholder')}
            className={cx(styles.input, errors.email && styles.inputError)}
            {...register('email', {
              required: k('emailRequired'),
              pattern: { value: EMAIL_PATTERN, message: k('emailInvalid') },
            })}
          />
        </MembershipField>

        <MembershipField
          id="login-password"
          label={
            <span className={styles.labelRow}>
              <span>{k('passwordLabel')}</span>
              <button
                type="button"
                className={styles.forgotLinkBtn}
                onClick={() => setShowForgot(true)}
              >
                {k('forgotPasswordLink')}
              </button>
            </span>
          }
          error={errors.password?.message}
        >
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            placeholder={k('passwordPlaceholder')}
            className={cx(styles.input, errors.password && styles.inputError)}
            {...register('password', { required: k('passwordRequired') })}
          />
        </MembershipField>
      </div>

      <Button type="submit" variant="primary" size="md" isLoading={isSubmitting}>
        {k('loginSubmit')}
      </Button>
    </form>
  );
}
