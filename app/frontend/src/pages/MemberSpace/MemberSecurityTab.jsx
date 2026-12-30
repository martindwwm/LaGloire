import { useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';
import { Button, ConfirmDialog, PasswordInput, PasswordStrengthMeter } from '../../components/common';
import { MIN_PASSWORD_LENGTH } from '../../utils/passwordPolicy';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import { usePasswordForm } from './usePasswordForm';
import styles from './MemberSpaceTabs.module.css';

export function MemberSecurityTab({ user, onAccountDeleted }) {
  const { t } = useTranslation();
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const {
    register,
    newPassword,
    saving,
    sendingReset,
    onSubmit,
    handleRequestEmailReset,
  } = usePasswordForm(user);

  const handleConfirmDeleteAccount = async () => {
    setConfirmDeleteOpen(false);
    try {
      await apiService.deleteMemberAccount();
      toast.success(t('memberSpace.security.deleteSuccess'));
      onAccountDeleted?.();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className={styles.splitStack}>
      <section className={styles.panelCard}>
        <h2 className={styles.panelTitle}>{t('memberSpace.security.title')}</h2>
        <p className={styles.panelSubtitle}>{t('memberSpace.security.subtitle')}</p>

        <form className={styles.formStack} onSubmit={onSubmit} noValidate>
          <label className={styles.fieldGroup} htmlFor="security-current-password">
            <span className={styles.fieldLabelRow}>
              <span>{t('memberSpace.security.currentPassword')}</span>
              {user?.email && (
                <button
                  type="button"
                  className={styles.inlineLinkBtn}
                  onClick={handleRequestEmailReset}
                  disabled={sendingReset}
                >
                  {t('memberSpace.security.forgotCurrentPrompt')}{' '}
                  <strong>{t('memberSpace.security.forgotCurrentAction')}</strong>
                </button>
              )}
            </span>
            <PasswordInput
              id="security-current-password"
              className={styles.input}
              autoComplete="current-password"
              {...register('currentPassword', { required: true })}
            />
          </label>
          <label className={styles.fieldGroup} htmlFor="security-new-password">
            <span>{t('memberSpace.security.newPassword')}</span>
            <PasswordInput
              id="security-new-password"
              className={styles.input}
              autoComplete="new-password"
              minLength={MIN_PASSWORD_LENGTH}
              {...register('newPassword', { required: true, minLength: MIN_PASSWORD_LENGTH })}
            />
            <PasswordStrengthMeter
              password={newPassword}
              email={user?.email}
              fullName={user?.fullName}
            />
          </label>
          <label className={styles.fieldGroup} htmlFor="security-confirm-password">
            <span>{t('memberSpace.security.confirmPassword')}</span>
            <PasswordInput
              id="security-confirm-password"
              className={styles.input}
              autoComplete="new-password"
              minLength={MIN_PASSWORD_LENGTH}
              {...register('confirmPassword', { required: true, minLength: MIN_PASSWORD_LENGTH })}
            />
          </label>
          <div>
            <Button type="submit" variant="primary" isLoading={saving}>
              {t('memberSpace.security.saveBtn')}
            </Button>
          </div>
        </form>
      </section>

      <section className={styles.panelCard}>
        <h3 className={styles.panelTitle}>{t('memberSpace.security.dangerTitle')}</h3>
        <p className={styles.panelSubtitle}>{t('memberSpace.security.dangerSubtitle')}</p>
        <button type="button" className={styles.photoRemoveBtn} onClick={() => setConfirmDeleteOpen(true)}>
          <MemberSpaceIcon name="trash" size={15} />
          <span>{t('memberSpace.security.deleteBtn')}</span>
        </button>
      </section>

      <ConfirmDialog
        isOpen={confirmDeleteOpen}
        message={t('memberSpace.security.deleteConfirm')}
        confirmLabel={t('memberSpace.security.deleteBtn')}
        onConfirm={handleConfirmDeleteAccount}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </div>
  );
}
