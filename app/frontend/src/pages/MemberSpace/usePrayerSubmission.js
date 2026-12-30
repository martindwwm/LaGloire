import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';

export function usePrayerSubmission(onReload) {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: { message: '' },
  });

  const prayerText = watch('message') || '';

  const onSubmit = handleSubmit(async ({ message }) => {
    const trimmed = message.trim();
    if (trimmed.length < 10) return;

    try {
      await apiService.submitMemberPrayer(trimmed);
      toast.success(t('memberSpace.prayers.toastSuccess'));
      reset();
      await onReload();
    } catch (err) {
      toast.error(err?.message || 'Erreur lors de la transmission.');
    }
  });

  return {
    register,
    prayerText,
    submitting: isSubmitting,
    onSubmit,
  };
}
