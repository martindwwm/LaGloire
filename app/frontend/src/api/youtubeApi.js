import { API_ROUTES } from '../utils/constants';
import { apiClient } from './apiClient';

/**
 * Appels HTTP liés au statut de santé et aux flux YouTube via l'instance Axios `apiClient`.
 */
export const youtubeApi = {
  ping() {
    return apiClient.get(API_ROUTES.PING);
  },

  getLiveStatus() {
    return apiClient.get(API_ROUTES.LIVE_STATUS);
  },

  getYoutubeVideos(limit = 6) {
    return apiClient.get(API_ROUTES.YOUTUBE_VIDEOS, { params: { limit } });
  },
};
