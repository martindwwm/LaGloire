import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../../api/endpoints';

export const NEWSLETTER_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useNewsletterSubscribe() {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    mode: 'onSubmit',
    defaultValues: { email: '' },
  });

  const onSubscribe = async ({ email }) => {
    try {
      await apiService.subscribeNewsletter(email);
      toast.success(t('footer.newsletterSuccess'));
      reset({ email: '' }, { keepIsSubmitted: true, keepSubmitCount: true });
    } catch (error) {
      toast.error(error.message || t('footer.newsletterInvalid'));
      throw error;
    }
  };

  return {
    register,
    errors,
    isSubmitting,
    isSubmitSuccessful,
    submitHandler: handleSubmit(onSubscribe),
  };
}
