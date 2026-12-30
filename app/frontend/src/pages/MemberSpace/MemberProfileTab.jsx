import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common';
import { MEMBERSHIP_TIERS } from '../../utils/constants';
import { MemberAvatarPicker } from './MemberAvatarPicker';
import { useProfileForm } from './useProfileForm';
import styles from './MemberSpaceTabs.module.css';

export function MemberProfileTab({ user, newsletterSubscribed, onReload }) {
  const { t } = useTranslation();
  const roleNames = t('membershipModal.roleNames', { returnObjects: true }) || {};
  const { register, avatarUrl, setAvatarUrl, saving, onSubmit } = useProfileForm(
    user,
    newsletterSubscribed,
    onReload
  );

  return (
    <section className={styles.panelCard}>
      <h2 className={styles.panelTitle}>{t('memberSpace.profile.title')}</h2>
      <p className={styles.panelSubtitle}>{t('memberSpace.profile.subtitle')}</p>

      <form className={styles.formGrid} onSubmit={onSubmit} noValidate>
        <MemberAvatarPicker
          user={user}
          avatarUrl={avatarUrl}
          onChangeAvatar={setAvatarUrl}
        />

        <label className={styles.fieldGroup}>
          <span>{t('memberSpace.profile.fullNameLabel')}</span>
          <input type="text" className={styles.input} {...register('fullName', { required: true })} />
        </label>

        <label className={styles.fieldGroup}>
          <span>{t('memberSpace.profile.emailLabel')}</span>
          <input type="email" className={styles.input} value={user.email} disabled />
        </label>

        <label className={styles.fieldGroup}>
          <span>{t('memberSpace.profile.phoneLabel')}</span>
          <input type="tel" className={styles.input} {...register('phone')} />
        </label>

        <label className={styles.fieldGroup}>
          <span>{t('memberSpace.profile.roleLabel')}</span>
          <select className={styles.input} {...register('role')}>
            {Object.values(MEMBERSHIP_TIERS).map((tier) => (
              <option key={tier} value={tier}>{roleNames[tier] || tier}</option>
            ))}
          </select>
        </label>

        <label className={styles.fieldGroupFull}>
          <span>{t('memberSpace.profile.motivationLabel')}</span>
          <textarea rows={3} className={styles.textarea} {...register('motivation')} />
        </label>

        <label className={styles.checkboxRow}>
          <input type="checkbox" {...register('newsletterSubscribed')} />
          <span>{t('memberSpace.profile.newsletterLabel')}</span>
        </label>

        <div className={styles.fieldGroupFull}>
          <Button type="submit" variant="primary" isLoading={saving}>
            {t('memberSpace.profile.saveBtn')}
          </Button>
        </div>
      </form>
    </section>
  );
}
