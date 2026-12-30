import { useTranslation } from 'react-i18next';
import { cx } from '../../../utils/cx';
import { NEWSLETTER_EMAIL_PATTERN, useNewsletterSubscribe } from './useNewsletterSubscribe';
import styles from './Footer.module.css';

export function NewsletterForm() {
  const { t } = useTranslation();
  const { register, errors, isSubmitting, isSubmitSuccessful, submitHandler } =
    useNewsletterSubscribe();

  if (isSubmitSuccessful) {
    return <p className={styles.subscribedMsg}>{t('footer.newsletterSuccess')}</p>;
  }

  return (
    <div>
      <form onSubmit={submitHandler} noValidate className={styles.newsletterForm}>
        <input
          type="email"
          autoComplete="email"
          placeholder={t('footer.newsletterPlaceholder')}
          aria-label={t('footer.newsletterAria')}
          aria-invalid={Boolean(errors.email)}
          className={cx(styles.newsletterInput, errors.email && styles.newsletterInputError)}
          {...register('email', {
            required: t('footer.newsletterRequired'),
            pattern: {
              value: NEWSLETTER_EMAIL_PATTERN,
              message: t('footer.newsletterInvalid'),
            },
          })}
        />
        <button type="submit" disabled={isSubmitting} className={styles.btnNewsletter}>
          OK
        </button>
      </form>
      {errors.email && (
        <span className={styles.newsletterErrorText} role="alert">
          {errors.email.message}
        </span>
      )}
    </div>
  );
}
