import { adminApi } from './adminApi';
import { authApi } from './authApi';
import { contactApi } from './contactApi';
import { buildDonationPayload, donationApi } from './donationApi';
import { memberApi } from './memberApi';
import { youtubeApi } from './youtubeApi';

export { buildDonationPayload };
export { adminApi, authApi, contactApi, donationApi, memberApi, youtubeApi };

/**
 * Façade regroupant l'ensemble des modules d'appels HTTP basés sur l'instance Axios `apiClient`.
 */
export const apiService = {
  ...youtubeApi,
  ...authApi,
  ...contactApi,
  ...donationApi,
  ...memberApi,
  ...adminApi,
};
