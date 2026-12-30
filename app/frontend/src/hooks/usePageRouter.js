import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DEFAULT_DONATION_TYPE } from '../utils/constants';
import { scrollToElement, scrollToY } from '../utils/smoothScroll';

export const PAGES = {
  home: 'home',
  donation: 'donation',
  memberSpace: 'memberSpace',
  adminSpace: 'adminSpace',
  resetPassword: 'resetPassword',
  verifyEmail: 'verifyEmail',
  legal: 'legal',
  statutes: 'statutes',
  privacy: 'privacy',
};

export const ROUTES = {
  [PAGES.home]: '/',
  [PAGES.donation]: '/don',
  [PAGES.memberSpace]: '/espace-membre',
  [PAGES.adminSpace]: '/admin',
  [PAGES.resetPassword]: '/reinitialiser-mot-de-passe',
  [PAGES.verifyEmail]: '/verifier-email',
  [PAGES.legal]: '/mentions-legales',
  [PAGES.statutes]: '/statuts',
  [PAGES.privacy]: '/politique-de-confidentialite',
};

const SCROLL_AFTER_RENDER_MS = 60;

const scrollToSectionId = (sectionId) => {
  const cleanId = typeof sectionId === 'string' ? sectionId.replace(/^#/, '') : '';
  if (!cleanId || cleanId === 'hero') {
    scrollToY(0);
    return;
  }
  const element = document.getElementById(cleanId);
  if (element) scrollToElement(element);
};

/**
 * Hook de navigation basé sur React Router (`useNavigate` / `useLocation`).
 */
export function usePageRouter() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentPage =
    location.pathname === ROUTES[PAGES.donation]
      ? PAGES.donation
      : location.pathname === ROUTES[PAGES.memberSpace]
        ? PAGES.memberSpace
        : location.pathname === ROUTES[PAGES.resetPassword]
          ? PAGES.resetPassword
          : location.pathname === ROUTES[PAGES.verifyEmail]
            ? PAGES.verifyEmail
            : location.pathname === ROUTES[PAGES.legal]
            ? PAGES.legal
            : location.pathname === ROUTES[PAGES.statutes]
              ? PAGES.statutes
              : location.pathname === ROUTES[PAGES.privacy]
                ? PAGES.privacy
                : PAGES.home;

  const donationType =
    typeof location.state?.donationType === 'string'
      ? location.state.donationType
      : DEFAULT_DONATION_TYPE;

  const openDonation = useCallback(
    (type = DEFAULT_DONATION_TYPE) => {
      const nextType = typeof type === 'string' ? type : DEFAULT_DONATION_TYPE;
      navigate(ROUTES[PAGES.donation], { state: { donationType: nextType } });
      scrollToY(0);
    },
    [navigate]
  );

  const openMemberSpace = useCallback(() => {
    navigate(ROUTES[PAGES.memberSpace]);
    scrollToY(0);
  }, [navigate]);

  const openAdminSpace = useCallback(() => {
    navigate(ROUTES[PAGES.adminSpace]);
    scrollToY(0);
  }, [navigate]);

  const navigateHome = useCallback(
    (targetSectionId) => {
      navigate(ROUTES[PAGES.home]);
      window.setTimeout(() => scrollToSectionId(targetSectionId), SCROLL_AFTER_RENDER_MS);
    },
    [navigate]
  );

  return { currentPage, donationType, openDonation, openMemberSpace, openAdminSpace, navigateHome };
}
