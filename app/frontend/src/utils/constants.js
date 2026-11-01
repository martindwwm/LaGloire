export const APP_CONFIG = {
  name: 'LaGloire',
  version: '1.0.0',
  apiBaseUrl: import.meta.env.VITE_API_URL || '/api',
};

export const API_ROUTES = {
  PING: '/ping',
  LIVE_STATUS: '/live/status',
  YOUTUBE_VIDEOS: '/youtube/videos',
  CONTACT: '/contact',
  MEMBERSHIP: '/membership',
  DONATION: '/donations',
  NEWSLETTER: '/newsletter',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
  },
};

/** Types d'engagement proposés aux futurs membres (alignés avec la section Adhésion). */
export const MEMBERSHIP_TIERS = Object.freeze({
  VOLUNTEER: 'Bénévole',
  MEMBER: 'Adhérent',
  DONOR: "Membre d'honneur",
});

export const DEFAULT_MEMBERSHIP_TIER = MEMBERSHIP_TIERS.VOLUNTEER;

/** Types de dons selon les préceptes bibliques. */
export const DONATION_TYPES = Object.freeze({
  TITHE: 'tithe',
  OFFERING: 'offering',
  THANKSGIVING: 'thanksgiving',
  SEED_MISSION: 'seed_mission',
  ALMSGIVING: 'almsgiving',
});

export const DEFAULT_DONATION_TYPE = DONATION_TYPES.OFFERING;

export const DONATION_TYPE_OPTIONS = Object.freeze([
  { value: DONATION_TYPES.TITHE },
  { value: DONATION_TYPES.OFFERING },
  { value: DONATION_TYPES.THANKSGIVING },
  { value: DONATION_TYPES.SEED_MISSION },
  { value: DONATION_TYPES.ALMSGIVING },
]);

/** Fréquences de don disponibles. */
export const DONATION_FREQUENCIES = Object.freeze([
  { value: 'single' },
  { value: 'once' },
  { value: 'monthly' },
]);

/** Devises proposées pour les dons internationaux. */
export const DEFAULT_DONATION_CURRENCY = 'EUR';

export const DONATION_CURRENCIES = Object.freeze([
  { code: 'EUR', symbol: '€', presets: [20, 50, 100, 250] },
  { code: 'USD', symbol: '$', presets: [20, 50, 100, 250] },
  { code: 'XAF', symbol: 'FCFA', presets: [5000, 10000, 25000, 50000] },
  { code: 'XOF', symbol: 'FCFA', presets: [5000, 10000, 25000, 50000] },
  { code: 'CAD', symbol: '$ CA', presets: [20, 50, 100, 250] },
  { code: 'CHF', symbol: 'CHF', presets: [20, 50, 100, 250] },
  { code: 'GBP', symbol: '£', presets: [20, 50, 100, 250] },
]);

export const DONATION_PRESET_AMOUNTS = Object.freeze([20, 50, 100, 250]);

/** Moyens de paiement proposés. */
export const DONATION_PAYMENT_METHODS = Object.freeze([
  { value: 'card' },
  { value: 'transfer' },
  { value: 'paypal' },
]);
