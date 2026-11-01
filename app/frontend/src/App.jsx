import { lazy, Suspense, useEffect, useState } from 'react';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/Home/HomePage';
import {
  DEFAULT_DONATION_TYPE,
  DEFAULT_MEMBERSHIP_TIER,
  MEMBERSHIP_TIERS,
} from './utils/constants';
import { scrollToElement, scrollToY } from './utils/smoothScroll';

const DonationPage = lazy(() =>
  import('./pages/Donation/DonationPage').then((m) => ({
    default: m.DonationPage,
  }))
);
const MembershipModal = lazy(() =>
  import('./components/membership/MembershipModal').then((m) => ({
    default: m.MembershipModal,
  }))
);

function getInitialPage() {
  return window.location.pathname === '/don' ? 'donation' : 'home';
}

/**
 * Application LaGloire - Site officiel de l'association.
 */
export default function App() {
  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [donationType, setDonationType] = useState(DEFAULT_DONATION_TYPE);

  const [isMembershipOpen, setIsMembershipOpen] = useState(false);
  const [membershipTier, setMembershipTier] = useState(DEFAULT_MEMBERSHIP_TIER);

  // Synchronisation avec les boutons Précédent / Suivant du navigateur
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(
        window.location.pathname === '/don' ? 'donation' : 'home'
      );
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenDonation = (type = DEFAULT_DONATION_TYPE) => {
    setDonationType(typeof type === 'string' ? type : DEFAULT_DONATION_TYPE);
    setCurrentPage('donation');
    if (window.location.pathname !== '/don') {
      window.history.pushState({}, '', '/don');
    }
  };

  const handleNavigateHome = (targetSectionId) => {
    setCurrentPage('home');
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }

    window.setTimeout(() => {
      const cleanId =
        typeof targetSectionId === 'string'
          ? targetSectionId.replace(/^#/, '')
          : '';
      if (!cleanId || cleanId === 'hero') {
        scrollToY(0);
        return;
      }
      const element = document.getElementById(cleanId);
      if (element) {
        scrollToElement(element);
      }
    }, 60);
  };

  const handleOpenMembership = (tier = DEFAULT_MEMBERSHIP_TIER) => {
    if (tier === MEMBERSHIP_TIERS.DONOR) {
      handleOpenDonation();
      return;
    }
    setMembershipTier(
      typeof tier === 'string' ? tier : DEFAULT_MEMBERSHIP_TIER
    );
    setIsMembershipOpen(true);
  };

  const handleCloseMembership = () => {
    setIsMembershipOpen(false);
  };

  return (
    <Layout
      currentPage={currentPage}
      onNavigateHome={handleNavigateHome}
      onOpenMembership={handleOpenMembership}
      onOpenDonation={handleOpenDonation}
    >
      {currentPage === 'donation' ? (
        <Suspense fallback={null}>
          <DonationPage
            defaultDonationType={donationType}
            onBackHome={() => handleNavigateHome('hero')}
          />
        </Suspense>
      ) : (
        <HomePage
          onOpenMembership={handleOpenMembership}
          onOpenDonation={handleOpenDonation}
        />
      )}

      {/* Modale d'adhésion interactive accessible depuis toute la page */}
      <Suspense fallback={null}>
        <MembershipModal
          isOpen={isMembershipOpen}
          onClose={handleCloseMembership}
          defaultTier={membershipTier}
        />
      </Suspense>
    </Layout>
  );
}
