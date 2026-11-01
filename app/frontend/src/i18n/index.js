import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './locales/en';
import { fr } from './locales/fr';

const STORAGE_KEY = 'lagloire_lang';

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    // Fallback sur le français par défaut
  }
  return 'fr';
}

const initialLang = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    en: { translation: en },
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
  try {
    window.localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // Ignorer en navigation privée restreinte
  }
});

export default i18n;
