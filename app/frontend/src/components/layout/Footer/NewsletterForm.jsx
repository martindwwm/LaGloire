import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../utils/cx';
import styles from './Footer.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm() {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    mode: 'onSubmit',
    defaultValues: { email: '' },
  });

  const onSubscribe = () => {
    reset({ email: '' }, { keepIsSubmitted: true, keepSubmitCount: true });
  };

  if (isSubmitSuccessful) {
    return (
      <p className={styles.subscribedMsg}>{t('footer.newsletterSuccess')}</p>
    );
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubscribe)}
        noValidate
        className={styles.newsletterForm}
      >
        <input
          type="email"
          autoComplete="email"
          placeholder={t('footer.newsletterPlaceholder')}
          aria-label={t('footer.newsletterAria')}
          aria-invalid={Boolean(errors.email)}
          className={cx(
            styles.newsletterInput,
            errors.email && styles.newsletterInputError
          )}
          {...register('email', {
            required: t('footer.newsletterRequired'),
            pattern: {
              value: EMAIL_PATTERN,
              message: t('footer.newsletterInvalid'),
            },
          })}
        />
        <button type="submit" className={styles.btnNewsletter}>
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
