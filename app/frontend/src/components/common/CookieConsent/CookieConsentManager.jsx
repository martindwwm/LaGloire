import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PAGES, ROUTES } from '../../../hooks/usePageRouter';
import {
  COOKIE_PREFERENCES_OPEN_EVENT,
  cookieConsentStorage,
  DEFAULT_PREFERENCES,
} from '../../../utils/cookieConsentStorage';
import { CookieBanner } from './CookieBanner';
import { CookiePreferencesModal } from './CookiePreferencesModal';

/**
 * Orchestrateur global du consentement aux cookies :
 * - Affiche la bannière si aucun choix valide (non expiré) n'existe.
 * - Écoute `lagloire:open-cookie-preferences` (bouton du footer) pour réouvrir la modale à tout moment.
 */
export function CookieConsentManager() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [consent, setConsent] = useState(() => cookieConsentStorage.get());
  const [isPrefsOpen, setIsPrefsOpen] = useState(false);
  const [prefsKey, setPrefsKey] = useState(0);

  const openPreferences = useCallback(() => {
    setPrefsKey((k) => k + 1);
    setIsPrefsOpen(true);
  }, []);

  const handleOpenPrivacyPage = useCallback(() => {
    setIsPrefsOpen(false);
    navigate(ROUTES[PAGES.privacy]);
  }, [navigate]);

  useEffect(() => {
    window.addEventListener(COOKIE_PREFERENCES_OPEN_EVENT, openPreferences);
    return () => {
      window.removeEventListener(COOKIE_PREFERENCES_OPEN_EVENT, openPreferences);
    };
  }, [openPreferences]);

  const applyConsent = useCallback(
    (preferences, showToast = false) => {
      const saved = cookieConsentStorage.save(preferences);
      setConsent(saved);
      setIsPrefsOpen(false);
      if (showToast) {
        toast.success(t('cookies.modal.savedToast'));
      }
    },
    [t]
  );

  const handleAcceptAll = useCallback(() => {
    applyConsent({ necessary: true, preferences: true, analytics: true }, isPrefsOpen);
  }, [applyConsent, isPrefsOpen]);

  const handleRejectAll = useCallback(() => {
    applyConsent({ necessary: true, preferences: false, analytics: false }, isPrefsOpen);
  }, [applyConsent, isPrefsOpen]);

  const handleSaveCustom = useCallback(
    (draft) => {
      applyConsent(draft, true);
    },
    [applyConsent]
  );

  const currentPreferences = consent?.preferences || DEFAULT_PREFERENCES;

  return (
    <>
      <CookieBanner
        isVisible={!consent && !isPrefsOpen}
        onAcceptAll={handleAcceptAll}
        onRejectAll={handleRejectAll}
        onCustomize={openPreferences}
        onOpenPrivacy={handleOpenPrivacyPage}
      />

      <CookiePreferencesModal
        key={prefsKey}
        isOpen={isPrefsOpen}
        initialPreferences={currentPreferences}
        onClose={() => setIsPrefsOpen(false)}
        onSave={handleSaveCustom}
        onAcceptAll={handleAcceptAll}
        onRejectAll={handleRejectAll}
        onOpenPrivacy={handleOpenPrivacyPage}
      />
    </>
  );
}
