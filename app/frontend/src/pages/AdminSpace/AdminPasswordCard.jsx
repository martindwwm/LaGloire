import { useTranslation } from 'react-i18next';
import { Button, PasswordInput, PasswordStrengthMeter } from '../../components/common';
import { MIN_PASSWORD_LENGTH } from '../../utils/passwordPolicy';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { usePasswordForm } from '../MemberSpace/usePasswordForm';

/** Carte de changement de mot de passe de l'administrateur. */
export function AdminPasswordCard({ adminUser }) {
  const { t } = useTranslation();
  const {
    register,
    newPassword,
    saving,
    sendingReset,
    onSubmit,
    handleRequestEmailReset,
  } = usePasswordForm(adminUser);

  return (
    <section className={tabStyles.panelCard}>
      <h2 className={tabStyles.panelTitle}>{t('memberSpace.security.title')}</h2>
      <p className={tabStyles.panelSubtitle}>{t('memberSpace.security.subtitle')}</p>

      <form className={tabStyles.formStack} onSubmit={onSubmit} noValidate>
        <label className={tabStyles.fieldGroup} htmlFor="admin-current-password">
          <span className={tabStyles.fieldLabelRow}>
            <span>{t('memberSpace.security.currentPassword')}</span>
            {adminUser?.email && (
              <button
                type="button"
                className={tabStyles.inlineLinkBtn}
                onClick={handleRequestEmailReset}
                disabled={sendingReset}
              >
                {t('memberSpace.security.forgotCurrentPrompt')}{' '}
                <strong>{t('memberSpace.security.forgotCurrentAction')}</strong>
              </button>
            )}
          </span>
          <PasswordInput
            id="admin-current-password"
            className={tabStyles.input}
            autoComplete="current-password"
            {...register('currentPassword', { required: true })}
          />
        </label>

        <label className={tabStyles.fieldGroup} htmlFor="admin-new-password">
          <span>{t('memberSpace.security.newPassword')}</span>
          <PasswordInput
            id="admin-new-password"
            className={tabStyles.input}
            autoComplete="new-password"
            minLength={MIN_PASSWORD_LENGTH}
            {...register('newPassword', { required: true, minLength: MIN_PASSWORD_LENGTH })}
          />
          <PasswordStrengthMeter
            password={newPassword}
            email={adminUser?.email}
            fullName={adminUser?.fullName}
          />
        </label>

        <label className={tabStyles.fieldGroup} htmlFor="admin-confirm-password">
          <span>{t('memberSpace.security.confirmPassword')}</span>
          <PasswordInput
            id="admin-confirm-password"
            className={tabStyles.input}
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
  );
}
