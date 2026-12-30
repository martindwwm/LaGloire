import { apiClient } from './apiClient';

/**
 * Appels HTTP dédiés à l'Espace Administrateur (`/api/admin/*`).
 */
export const adminApi = {
  getAdminOverview() {
    return apiClient.get('/admin/overview');
  },

  updateAdminDailyWord(payload) {
    return apiClient.put('/admin/settings/daily-word', payload);
  },

  updateAdminMember(id, payload) {
    return apiClient.patch(`/admin/members/${id}`, payload);
  },

  deleteAdminMember(id) {
    return apiClient.delete(`/admin/members/${id}`);
  },

  updateAdminDonationStatus(id, status) {
    return apiClient.patch(`/admin/donations/${id}/status`, { status });
  },

  deleteAdminDonation(id) {
    return apiClient.delete(`/admin/donations/${id}`);
  },

  toggleAdminMessageStatus(id) {
    return apiClient.patch(`/admin/messages/${id}/status`);
  },

  replyToAdminMessage(id, reply) {
    return apiClient.post(`/admin/messages/${id}/reply`, { reply });
  },

  deleteAdminMessage(id) {
    return apiClient.delete(`/admin/messages/${id}`);
  },

  toggleAdminSubscriberStatus(id) {
    return apiClient.patch(`/admin/subscribers/${id}/status`);
  },

  deleteAdminSubscriber(id) {
    return apiClient.delete(`/admin/subscribers/${id}`);
  },

  sendAdminNewsletterBroadcast(payload) {
    return apiClient.post('/admin/newsletter/broadcast', payload);
  },

  createAdminEvent(payload) {
    return apiClient.post('/admin/events', payload);
  },

  deleteAdminEvent(id) {
    return apiClient.delete(`/admin/events/${id}`);
  },
};
