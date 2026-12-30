import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router-dom';
import { useAuthUser } from '../../hooks/useAuthUser';
import { useCheckoutReturn } from '../../hooks/useCheckoutReturn';
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  cookieConsentStorage,
} from '../../utils/cookieConsentStorage';
import { PAGES, ROUTES } from '../../hooks/usePageRouter';
import { DONATION_STATUSES } from '../../utils/constants';
import { MemberDonationsTab } from './MemberDonationsTab';
import { MemberOverviewTab } from './MemberOverviewTab';
import { MemberPrayersTab } from './MemberPrayersTab';
import { MemberProfileTab } from './MemberProfileTab';
import { MemberResourcesTab } from './MemberResourcesTab';
import { MemberSecurityTab } from './MemberSecurityTab';
import { MemberSpaceGuestView } from './MemberSpaceGuestView';
import { MemberSpaceHeader } from './MemberSpaceHeader';
import { MemberSpaceSidebar } from './MemberSpaceSidebar';
import { useMemberDashboard } from './useMemberDashboard';
import { useMemberNotifications } from './useMemberNotifications';
import styles from './MemberSpacePage.module.css';
import tabStyles from './MemberSpaceTabs.module.css';

const getCurrencyStorageKey = (userId) => `lagloire_member_currency_${userId || 'guest'}`;

export function MemberSpacePage({ onBackHome, onOpenMembership }) {
  const { t } = useTranslation();
  const { user, logout } = useAuthUser();
  const isAdmin = Boolean(user?.isAdmin);
  const [activeTab, setActiveTab] = useState('overview');
  const [donationsView, setDonationsView] = useState('history');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusedNotif, setFocusedNotif] = useState(null);
  const { dashboard, loading, reload } = useMemberDashboard(isAdmin ? null : user);
  const profile = dashboard?.user || user;
  const notifications = useMemberNotifications(profile, dashboard);

  const openDonationsTab = useCallback((view = 'history') => {
    setDonationsView(view);
    setActiveTab('donations');
  }, []);

  const handleSelectTab = useCallback((tab, options) => {
    if (tab === 'donations') {
      setDonationsView(options?.view || 'history');
    }
    setActiveTab(tab);
    setFocusedNotif(null);
  }, []);

  const handleSelectNotification = useCallback((item) => {
    const targetTab = item?.targetTab || 'overview';
    if (targetTab === 'donations') {
      setDonationsView('history');
    }
    setActiveTab(targetTab);
    setFocusedNotif({ tab: targetTab, title: item.title, body: item.body });
  }, []);

  const handleCheckoutSuccess = useCallback(
    (details) => {
      openDonationsTab('history');
      const isPaid = details.status === DONATION_STATUSES.PAID;
      toast.success(
        isPaid
          ? t('donationPage.checkoutSuccessToast', { reference: details.reference })
          : t('donationPage.checkoutPendingToast', { reference: details.reference })
      );
      reload();
    },
    [t, reload, openDonationsTab]
  );

  const handleCheckoutCancelled = useCallback(() => {
    openDonationsTab('new');
    toast(t('donationPage.checkoutCancelledToast'));
  }, [t, openDonationsTab]);

  const handleCheckoutError = useCallback(
    (error) => {
      toast.error(error?.message || t('donationPage.checkoutVerifyError'));
    },
    [t]
  );

  useCheckoutReturn({
    onSuccess: handleCheckoutSuccess,
    onCancelled: handleCheckoutCancelled,
    onError: handleCheckoutError,
  });

  const [selectedCurrency, setSelectedCurrency] = useState(() => {
    if (!cookieConsentStorage.hasConsent('preferences')) return '';
    try {
      return window.localStorage.getItem(getCurrencyStorageKey(user?.id)) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    const syncSavedCurrency = () => {
      try {
        if (!cookieConsentStorage.hasConsent('preferences')) {
          window.localStorage.removeItem(getCurrencyStorageKey(user?.id));
          return;
        }
        const saved = window.localStorage.getItem(getCurrencyStorageKey(user?.id)) || '';
        setSelectedCurrency(saved);
      } catch {
        setSelectedCurrency('');
      }
    };

    syncSavedCurrency();
    window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, syncSavedCurrency);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, syncSavedCurrency);
    };
  }, [user?.id]);

  const handleSelectCurrency = (code) => {
    setSelectedCurrency(code);
    if (!cookieConsentStorage.hasConsent('preferences')) return;
    try {
      if (code) {
        window.localStorage.setItem(getCurrencyStorageKey(user?.id), code);
      } else {
        window.localStorage.removeItem(getCurrencyStorageKey(user?.id));
      }
    } catch {
      // Ignore storage errors
    }
  };

  const effectiveCurrency = selectedCurrency || dashboard?.donations?.[0]?.currency || '';

  const handleLogout = async () => {
    onBackHome();
    await logout();
  };

  if (!user) {
    return <MemberSpaceGuestView onOpenMembership={onOpenMembership} onBackHome={onBackHome} />;
  }

  if (isAdmin) {
    return <Navigate to={ROUTES[PAGES.adminSpace]} replace />;
  }

  return (
    <div className={styles.portalShell}>
      <MemberSpaceSidebar
        user={profile}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenDonation={() => openDonationsTab('new')}
        onBackHome={onBackHome}
        onLogout={handleLogout}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <main className={styles.workspace}>
        <MemberSpaceHeader
          fullName={profile.fullName}
          activeTab={activeTab}
          notifications={notifications}
          selectedCurrency={effectiveCurrency}
          onSelectCurrency={handleSelectCurrency}
          onSelectTab={handleSelectTab}
          onSelectNotification={handleSelectNotification}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        {loading && !dashboard ? (
          <div className={styles.loadingState}>Chargement de votre espace membre...</div>
        ) : (
          <div className={styles.workspaceBody}>
            {focusedNotif && focusedNotif.tab === activeTab && (
              <div className={tabStyles.focusBanner} role="status">
                <div className={tabStyles.metaInlineRow}>
                  <span
                    className={tabStyles.newFocusDot}
                    aria-hidden="true"
                  />
                  <strong>{focusedNotif.title}</strong>
                  <span>— {focusedNotif.body}</span>
                </div>
                <button
                  type="button"
                  className={tabStyles.inlineLinkBtn}
                  onClick={() => setFocusedNotif(null)}
                >
                  ×
                </button>
              </div>
            )}
            {activeTab === 'overview' && (
              <MemberOverviewTab
                user={profile}
                stats={dashboard?.stats}
                dailyWord={dashboard?.dailyWord}
                newsletterSubscribed={dashboard?.newsletterSubscribed}
                notifications={notifications}
                selectedCurrency={effectiveCurrency}
                onSelectTab={handleSelectTab}
              />
            )}
            {activeTab === 'donations' && (
              <MemberDonationsTab
                user={profile}
                donations={dashboard?.donations}
                onReload={reload}
                selectedCurrency={effectiveCurrency}
                onSelectCurrency={handleSelectCurrency}
                activeView={donationsView}
                onChangeView={setDonationsView}
              />
            )}
            {activeTab === 'prayers' && <MemberPrayersTab messages={dashboard?.messages} onReload={reload} />}
            {activeTab === 'resources' && <MemberResourcesTab events={dashboard?.events} />}
            {activeTab === 'profile' && <MemberProfileTab user={profile} newsletterSubscribed={dashboard?.newsletterSubscribed} onReload={reload} />}
            {activeTab === 'security' && <MemberSecurityTab user={profile} onAccountDeleted={onBackHome} />}
          </div>
        )}
      </main>
    </div>
  );
}
