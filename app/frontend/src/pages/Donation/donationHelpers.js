import {
  DEFAULT_DONATION_CURRENCY,
  DEFAULT_DONATION_TYPE,
  DEFAULT_SACRIFICE_SUBTYPE,
  DONATION_CURRENCIES,
  DONATION_TYPES,
} from '../../utils/constants';

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^[0-9+\s().-]{8,20}$/;
export const AMOUNT_MIN = 1;
export const AMOUNT_MAX = 100000000;
export const PRAYER_MAX_LENGTH = 1000;
export const AMOUNT_LOCALE = 'fr-FR';

export const DEFAULT_VALUES = {
  donationType: DEFAULT_DONATION_TYPE,
  sacrificeSubtype: DEFAULT_SACRIFICE_SUBTYPE,
  frequency: 'single',
  currency: DEFAULT_DONATION_CURRENCY,
  amount: 50,
  paymentMethod: 'card',
  fullName: '',
  email: '',
  phone: '',
  address: '',
  postalCode: '',
  city: '',
  wantsTaxReceipt: true,
  isAnonymous: false,
  prayerIntention: '',
};

/** Options passed to setValue when a user picks a value. */
export const VALIDATE = { shouldValidate: true };

export function buildDefaultValues(donationType) {
  return { ...DEFAULT_VALUES, donationType };
}

export function findCurrency(code) {
  return (
    DONATION_CURRENCIES.find((item) => item.code === code) ||
    DONATION_CURRENCIES[0]
  );
}

/** Returns the i18n key prefix describing the active type / subtype. */
export function getTypeKeyPrefix(type, sacrificeSubtype) {
  return type === DONATION_TYPES.SACRIFICE
    ? `donationPage.sacrificeSubtypes.${sacrificeSubtype}`
    : `donationPage.types.${type}`;
}

/** Keeps the same preset position when switching currency. */
export function getAmountForCurrency(prevPresets, amount, nextCurrency) {
  const prevIdx = prevPresets.indexOf(Number(amount));
  return prevIdx !== -1
    ? nextCurrency.presets[prevIdx]
    : nextCurrency.presets[1];
}

export function formatAmount(amount, symbol) {
  return `${amount.toLocaleString(AMOUNT_LOCALE)} ${symbol}`;
}

/** Formate un montant selon les conventions de sa devise (ex. « 15,24 € », « 10 000 FCFA »). */
export function formatCurrencyAmount(amount, currencyCode) {
  return new Intl.NumberFormat(AMOUNT_LOCALE, {
    style: 'currency',
    currency: currencyCode,
  }).format(Number(amount));
}

/** Extrait du payload envoyé au backend les champs nécessaires au récapitulatif. */
export function toReceiptDetails({ reference, status, bankTransfer, payload }) {
  return {
    reference,
    status,
    bankTransfer: bankTransfer || null,
    donationType: payload.donationType,
    sacrificeSubtype: payload.sacrificeSubtype,
    frequency: payload.frequency,
    amount: payload.amount,
    currency: payload.currency,
    chargedAmount: null,
    chargedCurrency: null,
    paymentMethod: payload.paymentMethod,
    wantsTaxReceipt: payload.options.wantsTaxReceipt,
  };
}

export function toDonorSummary(payload) {
  return {
    fullName: payload.donor.fullName,
    email: payload.donor.email,
    isAnonymous: payload.options.isAnonymous,
  };
}

/**
 * Construit le récapitulatif affiché par `DonationSuccessView`.
 * @param details Données du don (payload local ou réponse `GET /api/donations/checkout/{id}`)
 * @param donor   Identité du donateur si connue localement, sinon `null`
 */
export function buildReceipt(details, donor, t) {
  const currency = findCurrency(details.currency);
  const isConverted = Boolean(details.chargedCurrency) && details.chargedCurrency !== details.currency;

  return {
    reference: details.reference,
    status: details.status,
    amount: Number(details.amount),
    currencyCode: currency.code,
    currencySymbol: currency.symbol,
    chargedLabel: isConverted
      ? formatCurrencyAmount(details.chargedAmount, details.chargedCurrency)
      : null,
    typeLabel: t(`${getTypeKeyPrefix(details.donationType, details.sacrificeSubtype)}.label`),
    frequencyLabel: t(`donationPage.frequencies.${details.frequency}`),
    paymentLabel: t(`donationPage.payments.${details.paymentMethod}`),
    wantsTaxReceipt: Boolean(details.wantsTaxReceipt),
    bankTransfer: details.bankTransfer || null,
    donorName: donor && !donor.isAnonymous ? donor.fullName : null,
    donorEmail: donor?.email || null,
  };
}
