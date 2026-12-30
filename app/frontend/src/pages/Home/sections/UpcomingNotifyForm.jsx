import { CheckCircle2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../../api/endpoints';
import { NEWSLETTER_EMAIL_PATTERN } from '../../../components/layout/Footer/useNewsletterSubscribe';
import { useAuthUser } from '../../../hooks/useAuthUser';
import styles from './UpcomingBookSection.module.css';

/**
 * Formulaire inline d'alerte de sortie des ouvrages.
 * Inscrit l'adresse email à la liste d'information (newsletter) via React Hook Form.
 */
export function UpcomingNotifyForm({ onClose }) {
  const { t } = useTranslation();
  const { user } = useAuthUser();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    mode: 'onSubmit',
    defaultValues: { email: user?.email || '' },
  });

  const onSubmit = async ({ email }) => {
    try {
      await apiService.subscribeNewsletter(email.trim());
      toast.success(t('upcomingBook.notifySuccessToast'));
    } catch (error) {
      toast.error(error?.message || t('upcomingBook.notifyInvalidEmail'));
      throw error;
    }
  };

  if (isSubmitSuccessful) {
    return (
      <div className={styles.notifySuccess} role="status">
        <CheckCircle2 size={18} aria-hidden="true" />
        <span>{t('upcomingBook.notifyConfirmed')}</span>
      </div>
    );
  }

  return (
    <form className={styles.notifyForm} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.notifyInputRow}>
        <input
          type="email"
          autoComplete="email"
          placeholder={t('upcomingBook.notifyPlaceholder')}
          aria-label={t('upcomingBook.notifyPlaceholder')}
          aria-invalid={Boolean(errors.email)}
          className={`${styles.notifyInput} ${errors.email ? styles.notifyInputError : ''}`}
          {...register('email', {
            required: t('upcomingBook.notifyInvalidEmail'),
            pattern: {
              value: NEWSLETTER_EMAIL_PATTERN,
              message: t('upcomingBook.notifyInvalidEmail'),
            },
          })}
        />
        <button type="submit" className={styles.notifySubmitBtn} disabled={isSubmitting}>
          {isSubmitting ? t('upcomingBook.notifySending') : t('upcomingBook.notifySubmit')}
        </button>
        <button
          type="button"
          className={styles.notifyCancelBtn}
          onClick={onClose}
          aria-label={t('common.closeModal')}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      {errors.email && (
        <span className={styles.notifyError} role="alert">
          {errors.email.message}
        </span>
      )}
    </form>
  );
}
