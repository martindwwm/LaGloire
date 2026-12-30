import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  cookieConsentStorage,
} from '../utils/cookieConsentStorage';
import { adminSpaceEn } from './locales/adminSpaceEn';
import { adminSpaceFr } from './locales/adminSpaceFr';
import { en } from './locales/en';
import { fr } from './locales/fr';
import { memberSpaceEn } from './locales/memberSpaceEn';
import { memberSpaceFr } from './locales/memberSpaceFr';

const STORAGE_KEY = 'lagloire_lang';

function getInitialLanguage() {
  if (!cookieConsentStorage.hasConsent('preferences')) {
    return 'fr';
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    // Fallback sur le français par défaut
  }
  return 'fr';
}

function persistLanguageIfAllowed(lng) {
  try {
    if (cookieConsentStorage.hasConsent('preferences')) {
      window.localStorage.setItem(STORAGE_KEY, lng);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignorer en navigation privée restreinte
  }
}

const initialLang = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: { ...fr, memberSpace: memberSpaceFr, adminSpace: adminSpaceFr } },
    en: { translation: { ...en, memberSpace: memberSpaceEn, adminSpace: adminSpaceEn } },
  },
  lng: initialLang,
  fallbackLng: 'fr',
  interpolation: {
    escapeValue: false,
  },
});

function syncDocumentMeta(lng) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lng;
  document.title =
    lng === 'en'
      ? 'TheGlory of God — Christian Outreach & Solidarity Association'
      : 'LaGloire de Dieu — Association de Solidarité & Entraide';
}

syncDocumentMeta(initialLang);

i18n.on('languageChanged', (lng) => {
  syncDocumentMeta(lng);
  persistLanguageIfAllowed(lng);
});

if (typeof window !== 'undefined') {
  window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, () => {
    persistLanguageIfAllowed(i18n.resolvedLanguage || i18n.language || 'fr');
  });
}

export default i18n;
