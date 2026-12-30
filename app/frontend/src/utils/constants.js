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
  DONATION_QUOTE: '/donations/quote',
  DONATION_CHECKOUT_STATUS: (sessionId) => `/donations/checkout/${encodeURIComponent(sessionId)}`,
  NEWSLETTER: '/newsletter',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD_VERIFY: '/auth/reset-password/verify',
    RESET_PASSWORD: '/auth/reset-password',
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
  SACRIFICE: 'sacrifice',
  THANKSGIVING: 'thanksgiving',
  SEED_MISSION: 'seed_mission',
  ALMSGIVING: 'almsgiving',
});

export const DEFAULT_DONATION_TYPE = DONATION_TYPES.OFFERING;

export const DONATION_TYPE_OPTIONS = Object.freeze([
  { value: DONATION_TYPES.TITHE },
  { value: DONATION_TYPES.OFFERING },
  { value: DONATION_TYPES.SACRIFICE },
  { value: DONATION_TYPES.THANKSGIVING },
  { value: DONATION_TYPES.SEED_MISSION },
  { value: DONATION_TYPES.ALMSGIVING },
]);

/** Sous-catégories lorsque le type de don sélectionné est « Sacrifice ». */
export const SACRIFICE_SUBTYPES = Object.freeze({
  REDEMPTION: 'redemption',
  ALTAR: 'altar',
});

export const DEFAULT_SACRIFICE_SUBTYPE = SACRIFICE_SUBTYPES.REDEMPTION;

export const SACRIFICE_SUBTYPE_OPTIONS = Object.freeze([
  { value: SACRIFICE_SUBTYPES.REDEMPTION },
  { value: SACRIFICE_SUBTYPES.ALTAR },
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
]);

/** Moyen de paiement traité en ligne via Stripe Checkout. */
export const ONLINE_PAYMENT_METHOD = 'card';

/** Statuts de don renvoyés par le backend (cf. `App\Entity\DonationStatus`). */
export const DONATION_STATUSES = Object.freeze({
  REGISTERED: 'registered',
  VERIFIED: 'verified',
  CANCELLED: 'cancelled',
  PENDING_PAYMENT: 'pending_payment',
  PAID: 'paid',
  FAILED: 'failed',
  EXPIRED: 'expired',
});

/** Paramètres ajoutés par Stripe Checkout à l'URL de retour. */
export const CHECKOUT_RETURN = Object.freeze({
  STATUS_PARAM: 'checkout',
  SESSION_PARAM: 'session_id',
  SUCCESS: 'success',
  CANCELLED: 'cancelled',
});

/** Page d'origine transmise au backend pour construire l'URL de retour Stripe. */
export const CHECKOUT_ORIGINS = Object.freeze({
  DONATION_PAGE: 'donation_page',
  MEMBER_SPACE: 'member_space',
});
