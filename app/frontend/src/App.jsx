import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppToaster, CookieConsentManager } from './components/common';
import { Layout } from './components/layout/Layout';
import { useMembershipModal } from './hooks/useMembershipModal';
import { PAGES, ROUTES, usePageRouter } from './hooks/usePageRouter';
import { HomePage } from './pages/Home/HomePage';

const DonationPage = lazy(() =>
  import('./pages/Donation/DonationPage').then((m) => ({ default: m.DonationPage }))
);
const MemberSpacePage = lazy(() =>
  import('./pages/MemberSpace/MemberSpacePage').then((m) => ({ default: m.MemberSpacePage }))
);
const AdminSpacePage = lazy(() =>
  import('./pages/AdminSpace/AdminSpacePage').then((m) => ({ default: m.AdminSpacePage }))
);
const ResetPasswordPage = lazy(() =>
  import('./pages/ResetPassword/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage }))
);
const VerifyEmailPage = lazy(() =>
  import('./pages/VerifyEmail/VerifyEmailPage').then((m) => ({ default: m.VerifyEmailPage }))
);
const LegalPage = lazy(() =>
  import('./pages/Legal/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const MembershipModal = lazy(() =>
  import('./components/membership/MembershipModal').then((m) => ({ default: m.MembershipModal }))
);

/**
 * Application LaGloire :
 * - `/espace-membre` est rendu en pleine page autonome (sans Navbar ni Footer du site vitrine).
 * - `/` et `/don` utilisent le `<Layout>` public.
 */
export default function App() {
  const { currentPage, donationType, openDonation, openMemberSpace, navigateHome } = usePageRouter();
  const membership = useMembershipModal(openDonation);

  return (
    <>
      <AppToaster />
      <CookieConsentManager />

      <Suspense fallback={null}>
        <Routes>
          <Route
            path={ROUTES[PAGES.adminSpace]}
            element={<AdminSpacePage onBackHome={() => navigateHome('hero')} />}
          />
          <Route
            path={ROUTES[PAGES.memberSpace]}
            element={
              <MemberSpacePage
                onBackHome={() => navigateHome('hero')}
                onOpenDonation={openDonation}
                onOpenMembership={membership.open}
              />
            }
          />
          <Route
            path={ROUTES[PAGES.donation]}
            element={
              <Layout currentPage={currentPage} onNavigateHome={navigateHome} onOpenMembership={membership.open} onOpenDonation={openDonation} onOpenMemberSpace={openMemberSpace}>
                <DonationPage defaultDonationType={donationType} onBackHome={() => navigateHome('hero')} />
              </Layout>
            }
          />
          <Route
            path={ROUTES[PAGES.resetPassword]}
            element={
              <Layout currentPage={currentPage} onNavigateHome={navigateHome} onOpenMembership={membership.open} onOpenDonation={openDonation} onOpenMemberSpace={openMemberSpace}>
                <ResetPasswordPage
                  onSuccess={openMemberSpace}
                  onBackHome={() => navigateHome('hero')}
                  onRequestNewLink={() => {
                    navigateHome('hero');
                    membership.open(undefined, 'login');
                  }}
                />
              </Layout>
            }
          />
          <Route
            path={ROUTES[PAGES.verifyEmail]}
            element={
              <Layout currentPage={currentPage} onNavigateHome={navigateHome} onOpenMembership={membership.open} onOpenDonation={openDonation} onOpenMemberSpace={openMemberSpace}>
                <VerifyEmailPage
                  onOpenMemberSpace={openMemberSpace}
                  onBackHome={() => navigateHome('hero')}
                />
              </Layout>
            }
          />
          <Route
            path={ROUTES[PAGES.legal]}
            element={
              <Layout currentPage={currentPage} onNavigateHome={navigateHome} onOpenMembership={membership.open} onOpenDonation={openDonation} onOpenMemberSpace={openMemberSpace}>
                <LegalPage docType="legal" onBackHome={() => navigateHome('hero')} />
              </Layout>
            }
          />
          <Route
            path={ROUTES[PAGES.statutes]}
            element={
              <Layout currentPage={currentPage} onNavigateHome={navigateHome} onOpenMembership={membership.open} onOpenDonation={openDonation} onOpenMemberSpace={openMemberSpace}>
                <LegalPage docType="statutes" onBackHome={() => navigateHome('hero')} />
              </Layout>
            }
          />
          <Route
            path={ROUTES[PAGES.privacy]}
            element={
              <Layout currentPage={currentPage} onNavigateHome={navigateHome} onOpenMembership={membership.open} onOpenDonation={openDonation} onOpenMemberSpace={openMemberSpace}>
                <LegalPage docType="privacy" onBackHome={() => navigateHome('hero')} />
              </Layout>
            }
          />
          <Route
            path={ROUTES[PAGES.home]}
            element={
              <Layout currentPage={currentPage} onNavigateHome={navigateHome} onOpenMembership={membership.open} onOpenDonation={openDonation} onOpenMemberSpace={openMemberSpace}>
                <HomePage onOpenMembership={membership.open} onOpenDonation={openDonation} />
              </Layout>
            }
          />
          <Route path="*" element={<Navigate to={ROUTES[PAGES.home]} replace />} />
        </Routes>
      </Suspense>

      <Suspense fallback={null}>
        <MembershipModal
          isOpen={membership.isOpen}
          onClose={membership.close}
          defaultTier={membership.tier}
          initialTab={membership.initialTab}
          onOpenMemberSpace={openMemberSpace}
        />
      </Suspense>
    </>
  );
}
