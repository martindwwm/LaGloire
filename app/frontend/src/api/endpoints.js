import { apiClient } from './client';
import { API_ROUTES } from '../utils/constants';

/**
 * Normalise et structure le payload d'un don avant envoi au backend Symfony (`POST /api/donations`).
 */
export function buildDonationPayload(values) {
  return {
    donationType: values.donationType,
    frequency: values.frequency,
    amount: Number(values.amount),
    currency: values.currency || 'EUR',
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
    prayerIntention: values.prayerIntention
      ? values.prayerIntention.trim()
      : null,
    submittedAt: new Date().toISOString(),
  };
}

/**
 * Génère une référence de transaction lisible côté client en attendant la réponse serveur.
 */
function generateReferencePrefix() {
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  return `LG-${year}-${randomSuffix}`;
}

export const apiService = {
  /**
   * Vérifie la santé et la connectivité du backend Symfony
   */
  async ping() {
    return apiClient.get(API_ROUTES.PING);
  },

  /**
   * Récupère le statut du direct YouTube auprès du backend (`GET /api/live/status`).
   */
  async getLiveStatus() {
    return apiClient.get(API_ROUTES.LIVE_STATUS);
  },

  /**
   * Récupère les dernières vidéos de la chaîne YouTube (`GET /api/youtube/videos`).
   */
  async getYoutubeVideos(limit = 6) {
    return apiClient.get(`${API_ROUTES.YOUTUBE_VIDEOS}?limit=${limit}`);
  },

  /**
   * Enregistre une intention / promesse de don auprès du backend (`POST /api/donations`).
   * Si l'endpoint backend n'est pas encore déployé, retourne une réponse normalisée
   * afin que tout le parcours front fonctionne de bout en bout.
   */
  async createDonation(formValues) {
    const payload = buildDonationPayload(formValues);

    try {
      const response = await apiClient.post(API_ROUTES.DONATION, payload);
      return {
        reference: response?.reference || generateReferencePrefix(),
        status: response?.status || 'registered',
        payload,
        serverResponse: response,
      };
    } catch {
      // Simulation fluide tant que le contrôleur Symfony /api/donations n'est pas branché
      await new Promise((resolve) => {
        window.setTimeout(resolve, 650);
      });

      return {
        reference: generateReferencePrefix(),
        status: 'pending_backend',
        payload,
      };
    }
  },
};
