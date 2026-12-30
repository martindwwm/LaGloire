import i18n from 'i18next';
import { API_ROUTES, CHECKOUT_ORIGINS, DEFAULT_DONATION_CURRENCY } from '../utils/constants';
import { apiClient } from './apiClient';

/** Normalise et structure le payload d'un don avant envoi au backend Symfony (`POST /api/donations`). */
export function buildDonationPayload(values, origin = CHECKOUT_ORIGINS.DONATION_PAGE) {
  return {
    donationType: values.donationType,
    sacrificeSubtype: values.sacrificeSubtype || null,
    frequency: values.frequency,
    amount: Number(values.amount),
    currency: values.currency || DEFAULT_DONATION_CURRENCY,
    paymentMethod: values.paymentMethod,
    donor: {
      fullName: values.isAnonymous ? 'Anonyme' : values.fullName.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone ? values.phone.trim() : null,
      address: values.address ? values.address.trim() : null,
      city: values.city ? values.city.trim() : null,
      postalCode: values.postalCode ? values.postalCode.trim() : null,
    },
    options: {
      isAnonymous: Boolean(values.isAnonymous),
      wantsTaxReceipt: Boolean(values.wantsTaxReceipt),
    },
    prayerIntention: values.prayerIntention ? values.prayerIntention.trim() : null,
    origin,
    locale: i18n.language,
    submittedAt: new Date().toISOString(),
  };
}

/**
 * Appels HTTP liés aux dons via l'instance Axios `apiClient`.
 */
export const donationApi = {
  /**
   * Enregistre le don. Pour un paiement par carte, la réponse contient `checkoutUrl`
   * (session Stripe Checkout) vers laquelle rediriger le donateur.
   */
  async createDonation(formValues, origin) {
    const payload = buildDonationPayload(formValues, origin);
    const data = await apiClient.post(API_ROUTES.DONATION, payload);
    return {
      reference: data.reference,
      status: data.status,
      checkoutUrl: data.checkoutUrl || null,
      bankTransfer: data.bankTransfer || null,
      payload,
    };
  },

  /** Montant réellement débité via Stripe (conversion de devise incluse). */
  getChargeQuote(amount, currency) {
    return apiClient.get(API_ROUTES.DONATION_QUOTE, { params: { amount, currency } });
  },

  /** Statut du paiement au retour de Stripe Checkout. */
  getCheckoutStatus(sessionId) {
    return apiClient.get(API_ROUTES.DONATION_CHECKOUT_STATUS(sessionId));
  },
};
