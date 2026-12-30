import { API_ROUTES } from '../utils/constants';
import { apiClient } from './apiClient';

/**
 * Appels HTTP liés au formulaire de contact et à la newsletter via l'instance Axios `apiClient`.
 */
export const contactApi = {
  submitContact(formData) {
    return apiClient.post(API_ROUTES.CONTACT, formData);
  },

  subscribeNewsletter(email) {
    return apiClient.post(API_ROUTES.NEWSLETTER, { email });
  },
};
