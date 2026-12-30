import { MailCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import { Button } from '../common';
import { MembershipField } from './MembershipField';
import { EMAIL_PATTERN } from './membershipFormConfig';
import { useForgotPassword } from './useForgotPassword';
import styles from './MembershipModal.module.css';

export function ForgotPasswordForm({ onBackToLogin }) {
  const { t } = useTranslation();
  const k = (key) => t(`membershipModal.${key}`);
  const { register, errors, isSubmitting, serverError, submittedEmail, onSubmit } =
    useForgotPassword();

  if (submittedEmail) {
    return (
      <div className={styles.successBox}>
        <div className={styles.successIcon} aria-hidden="true">
          <MailCheck size={24} />
        </div>
        <h3 className={styles.successTitle}>{k('forgotSuccessTitle')}</h3>
        <p className={styles.successText}>
          {k('forgotSuccessText')}{' '}
          <code className={styles.emailCode}>{submittedEmail}</code>.
        </p>
        <p className={styles.spamHint}>{k('forgotSpamHint')}</p>
        <div className={styles.closeAction}>
          <Button type="button" variant="secondary" onClick={onBackToLogin}>
            {k('forgotBackToLogin')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <p className={styles.introText}>{k('forgotIntro')}</p>
      {serverError && (
        <div className={styles.serverError} role="alert">
          {serverError}
        </div>
      )}

      <MembershipField id="forgot-email" label={k('emailLabel')} error={errors.email?.message}>
        <input
          id="forgot-email"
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

      <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
        {k('forgotSubmit')}
      </Button>

      <button type="button" className={styles.textLinkBtn} onClick={onBackToLogin}>
        {k('forgotBackToLogin')}
      </button>
    </form>
  );
}
