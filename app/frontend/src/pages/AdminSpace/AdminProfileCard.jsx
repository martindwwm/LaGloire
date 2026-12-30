import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';
import { Button } from '../../components/common';
import { MemberAvatarPicker } from '../MemberSpace/MemberAvatarPicker';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';

/** Formulaire de mise à jour du profil administrateur (photo, nom, téléphone). */
export function AdminProfileCard({ adminUser, onReload }) {
  const { t } = useTranslation();
  const adminId = adminUser?.id ?? null;
  const adminFullName = adminUser?.fullName || '';
  const adminPhone = adminUser?.phone || '';
  const adminAvatarUrl = adminUser?.avatarUrl || '';

  const [draftAvatar, setDraftAvatar] = useState(null);
  const avatarUrl = draftAvatar !== null ? draftAvatar : adminAvatarUrl;

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, isDirty },
  } = useForm({
    defaultValues: {
      fullName: adminFullName,
      phone: adminPhone,
    },
  });

  useEffect(() => {
    if (!adminId || isDirty) return;
    reset({
      fullName: adminFullName,
      phone: adminPhone,
    });
  }, [adminId, adminFullName, adminPhone, isDirty, reset]);

  const onSave = handleSubmit(async (values) => {
    try {
      await apiService.updateMemberProfile({
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        avatarUrl: avatarUrl || '',
      });
      setDraftAvatar(null);
      toast.success(t('adminSpace.account.profileSavedToast'));
      await onReload?.();
    } catch (err) {
      toast.error(err?.message || 'Erreur lors de la sauvegarde du profil.');
    }
  });

  return (
    <section className={tabStyles.panelCard}>
      <h2 className={tabStyles.panelTitle}>{t('adminSpace.account.profileTitle')}</h2>
      <p className={tabStyles.panelSubtitle}>{t('adminSpace.account.profileSubtitle')}</p>

      <form className={tabStyles.formGrid} onSubmit={onSave} noValidate>
        <MemberAvatarPicker
          user={adminUser}
          avatarUrl={avatarUrl}
          onChangeAvatar={setDraftAvatar}
        />

        <label className={tabStyles.fieldGroup}>
          <span>{t('memberSpace.profile.fullNameLabel')}</span>
          <input type="text" className={tabStyles.input} {...register('fullName', { required: true })} />
        </label>

        <label className={tabStyles.fieldGroup}>
          <span>{t('memberSpace.profile.emailLabel')}</span>
          <input type="email" className={tabStyles.input} value={adminUser?.email || ''} disabled />
        </label>

        <label className={tabStyles.fieldGroup}>
          <span>{t('memberSpace.profile.phoneLabel')}</span>
          <input type="tel" className={tabStyles.input} {...register('phone')} />
        </label>

        <div className={tabStyles.fieldGroupFull}>
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            {t('memberSpace.profile.saveBtn')}
          </Button>
        </div>
      </form>
    </section>
  );
}
