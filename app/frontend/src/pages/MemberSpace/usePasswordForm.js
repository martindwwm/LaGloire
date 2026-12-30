import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';
import { validateStrongPassword } from '../../utils/passwordPolicy';

export function usePasswordForm(user) {
  const { t } = useTranslation();
  const [sendingReset, setSendingReset] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const newPassword = watch('newPassword') || '';

  const onSubmit = handleSubmit(async (values) => {
    const policyCheck = validateStrongPassword(values.newPassword, t, {
      email: user?.email,
      fullName: user?.fullName,
    });
    if (policyCheck !== true) {
      toast.error(policyCheck);
      return;
    }

    if (values.newPassword !== values.confirmPassword) {
      toast.error(t('memberSpace.security.mismatchError'));
      return;
    }

    try {
      await apiService.updateMemberPassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      toast.success(t('memberSpace.security.toastSuccess'));
      reset();
    } catch (err) {
      toast.error(err?.message || 'Erreur lors de la mise à jour du mot de passe.');
    }
  });

  const handleRequestEmailReset = async () => {
    if (!user?.email || sendingReset) return;
    setSendingReset(true);
    try {
      await apiService.requestPasswordReset(user.email);
      toast.success(t('memberSpace.security.forgotCurrentSent'));
    } catch (err) {
      toast.error(err?.message || 'Impossible d’envoyer le lien.');
    } finally {
      setSendingReset(false);
    }
  };

  return {
    register,
    newPassword,
    saving: isSubmitting,
    sendingReset,
    onSubmit,
    handleRequestEmailReset,
  };
}
