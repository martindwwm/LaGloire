import { API_ROUTES } from '../utils/constants';
import { apiClient } from './apiClient';
import { authStorage } from './authStorage';

/**
 * Appels HTTP liés aux comptes membres et à l'authentification par cookie HttpOnly.
 * Utilise l'instance Axios partagée `apiClient`.
 */
export const authApi = {
  async registerMember(formData) {
    const data = await apiClient.post(API_ROUTES.MEMBERSHIP, formData);
    if (data?.member?.hasAccount) {
      authStorage.setUser(data.member);
    }
    return data;
  },

  async loginMember(credentials) {
    const data = await apiClient.post(API_ROUTES.AUTH.LOGIN, credentials);
    if (data?.user) {
      authStorage.setUser(data.user);
    }
    return data;
  },

  async logoutMember() {
    try {
      await apiClient.post('/auth/logout', {});
    } finally {
      authStorage.clearSession();
    }
  },

  async getMe() {
    const data = await apiClient.get('/auth/me');
    if (data?.user) {
      authStorage.setUser(data.user);
    }
    return data?.user || null;
  },

  async requestPasswordReset(email) {
    return apiClient.post(API_ROUTES.AUTH.FORGOT_PASSWORD, { email });
  },

  async verifyPasswordResetToken(token) {
    return apiClient.get(API_ROUTES.AUTH.RESET_PASSWORD_VERIFY, {
      params: { token },
    });
  },

  async verifyEmail(token) {
    return apiClient.get('/auth/verify-email', {
      params: { token },
    });
  },

  async resetPassword({ token, password }) {
    const data = await apiClient.post(API_ROUTES.AUTH.RESET_PASSWORD, {
      token,
      password,
    });
    if (data?.user) {
      authStorage.setUser(data.user);
    }
    return data;
  },
};
