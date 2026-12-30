import { apiClient } from './apiClient';
import { authStorage } from './authStorage';

/**
 * Appels HTTP dédiés à l'Espace Membre (tableau de bord, profil, sécurité, prières).
 * Utilise l'instance Axios partagée `apiClient` avec cookie HttpOnly.
 */
export const memberApi = {
  async getMemberDashboard() {
    const data = await apiClient.get('/member/dashboard');
    if (data?.user) {
      authStorage.setUser(data.user);
    }
    return data;
  },

  async updateMemberProfile(payload) {
    const data = await apiClient.put('/member/profile', payload);
    if (data?.user) {
      authStorage.setUser(data.user);
    }
    return data;
  },

  async updateMemberPassword(payload) {
    return apiClient.put('/member/password', payload);
  },

  async deleteMemberAccount() {
    const res = await apiClient.delete('/member/account');
    authStorage.clearSession();
    return res;
  },

  async submitMemberPrayer(message) {
    return apiClient.post('/member/prayer', { message });
  },

  async toggleMemberPrayerStatus(id) {
    return apiClient.patch(`/member/prayer/${id}/status`);
  },

  async deleteMemberPrayer(id) {
    return apiClient.delete(`/member/prayer/${id}`);
  },

  async markMemberNotificationRead(id) {
    return apiClient.patch(`/member/notifications/${id}/read`);
  },

  async markAllMemberNotificationsRead() {
    return apiClient.patch('/member/notifications/read-all');
  },

  async resendVerificationEmail() {
    return apiClient.post('/auth/resend-verification');
  },
};
