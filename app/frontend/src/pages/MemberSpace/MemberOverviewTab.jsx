import { useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';
import { MemberActivityFeed } from './MemberActivityFeed';
import { MemberBadgeCard } from './MemberBadgeCard';
import { MemberDailyWordBanner } from './MemberDailyWordBanner';
import { MemberQuickActionsPanel } from './MemberQuickActionsPanel';
import { MemberStatsGrid } from './MemberStatsGrid';
import styles from './MemberCard.module.css';

export function MemberOverviewTab({ user, stats, dailyWord, newsletterSubscribed, notifications, selectedCurrency, onSelectTab }) {
  const { t } = useTranslation();
  const [resending, setResending] = useState(false);

  const handleResendVerification = async () => {
    setResending(true);
    try {
      await apiService.resendVerificationEmail();
      toast.success(t('memberSpace.overview.verifyEmailSentToast'));
    } catch (err) {
      toast.error(err?.message || 'Impossible de renvoyer l’e-mail.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className={styles.dashboardStack}>
      {user && user.emailVerified === false && (
        <div className={styles.heroBanner}>
          <div className={styles.heroBannerContent}>
            <span className={styles.heroEyebrow}>{t('memberSpace.overview.verifyEmailEyebrow')}</span>
            <p className={styles.heroVerse}>
              {t('memberSpace.overview.verifyEmailText', { email: user.email })}
            </p>
          </div>
          <div className={styles.heroBannerActions}>
            <button
              type="button"
              className={styles.heroPrimaryBtn}
              disabled={resending}
              onClick={handleResendVerification}
            >
              {resending
                ? t('memberSpace.overview.verifyEmailSending')
                : t('memberSpace.overview.verifyEmailResendBtn')}
            </button>
          </div>
        </div>
      )}

      <MemberDailyWordBanner dailyWord={dailyWord} onSelectTab={onSelectTab} />

      <section className={styles.hubCard}>
        <div className={styles.hubTopGrid}>
          <MemberBadgeCard user={user} onSelectTab={onSelectTab} />
          <MemberStatsGrid
            stats={stats}
            newsletterSubscribed={newsletterSubscribed}
            selectedCurrency={selectedCurrency}
            onSelectTab={onSelectTab}
          />
        </div>

        <hr className={styles.hubDivider} />

        <div className={styles.hubBottomGrid}>
          <MemberActivityFeed items={notifications.items} onSelectTab={onSelectTab} />
          <MemberQuickActionsPanel onSelectTab={onSelectTab} />
        </div>
      </section>
    </div>
  );
}
