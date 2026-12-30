import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';
import { MEMBERSHIP_TIERS } from '../../utils/constants';

export function useProfileForm(user, newsletterSubscribed, onReload) {
  const { t } = useTranslation();
  const userId = user?.id ?? null;
  const userFullName = user?.fullName || '';
  const userPhone = user?.phone || '';
  const userRole = user?.role || MEMBERSHIP_TIERS.VOLUNTEER;
  const userMotivation = user?.motivation || '';
  const userAvatarUrl = user?.avatarUrl || '';

  const [draftAvatar, setDraftAvatar] = useState(null);
  const avatarUrl = draftAvatar !== null ? draftAvatar : userAvatarUrl;

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, isDirty },
  } = useForm({
    defaultValues: {
      fullName: userFullName,
      phone: userPhone,
      role: userRole,
      motivation: userMotivation,
      newsletterSubscribed: Boolean(newsletterSubscribed),
    },
  });

  useEffect(() => {
    if (!userId || isDirty) return;
    reset({
      fullName: userFullName,
      phone: userPhone,
      role: userRole,
      motivation: userMotivation,
      newsletterSubscribed: Boolean(newsletterSubscribed),
    });
  }, [
    userId,
    userFullName,
    userPhone,
    userRole,
    userMotivation,
    newsletterSubscribed,
    isDirty,
    reset,
  ]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      await apiService.updateMemberProfile({
        ...values,
        avatarUrl: avatarUrl || '',
      });
      setDraftAvatar(null);
      toast.success(t('memberSpace.profile.toastSuccess'));
      await onReload();
    } catch (err) {
      toast.error(err?.message || 'Erreur lors de la sauvegarde.');
    }
  });

  return {
    register,
    avatarUrl,
    setAvatarUrl: setDraftAvatar,
    saving: isSubmitting,
    onSubmit,
  };
}
