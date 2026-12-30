const STORAGE_KEY = 'lagloire_cookie_consent';
const CONSENT_VERSION = 1;
const CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000; // 6 mois (recommandation CNIL)

export const COOKIE_CONSENT_CHANGE_EVENT = 'lagloire:cookie-consent-change';
export const COOKIE_PREFERENCES_OPEN_EVENT = 'lagloire:open-cookie-preferences';

export const DEFAULT_PREFERENCES = Object.freeze({
  necessary: true,
  preferences: false,
  analytics: false,
});

function isValidConsentRecord(record) {
  if (!record || typeof record !== 'object') return false;
  if (record.version !== CONSENT_VERSION) return false;
  if (typeof record.expiresAt !== 'number' || Date.now() > record.expiresAt) return false;
  if (!record.preferences || typeof record.preferences !== 'object') return false;
  return true;
}

/**
 * Gère la lecture, la sauvegarde (durée 6 mois) et la diffusion
 * des choix de consentement cookies conformes RGPD / CNIL.
 */
export const cookieConsentStorage = {
  get() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!isValidConsentRecord(parsed)) {
        window.localStorage.removeItem(STORAGE_KEY);
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  },

  save(preferences) {
    const now = Date.now();
    const record = {
      version: CONSENT_VERSION,
      updatedAt: new Date(now).toISOString(),
      expiresAt: now + CONSENT_TTL_MS,
      preferences: {
        necessary: true,
        preferences: Boolean(preferences?.preferences),
        analytics: Boolean(preferences?.analytics),
      },
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota / private mode errors
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(COOKIE_CONSENT_CHANGE_EVENT, { detail: record })
      );
    }

    return record;
  },

  hasConsent(category) {
    if (category === 'necessary') return true;
    const record = this.get();
    return Boolean(record?.preferences?.[category]);
  },

  openPreferences() {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(COOKIE_PREFERENCES_OPEN_EVENT));
    }
  },
};
