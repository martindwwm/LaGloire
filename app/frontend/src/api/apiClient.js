import axios from 'axios';
import { APP_CONFIG } from '../utils/constants';

/**
 * Instance Axios centrale de l'application LaGloire.
 * - `withCredentials: true` transmet et reçoit automatiquement le cookie HttpOnly (`LAGLOIRE_TOKEN`).
 * - L'intercepteur de réponse déballe `response.data` et normalise les messages d'erreur serveur.
 */
export const apiClient = axios.create({
  baseURL: APP_CONFIG.apiBaseUrl.replace(/\/$/, ''),
  withCredentials: true,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const serverMessage = error.response?.data?.message;
    const status = error.response?.status;
    const message =
      serverMessage ||
      (status ? `Erreur HTTP ${status}` : error.message || 'Erreur réseau');

    const method = error.config?.method?.toUpperCase() || 'REQUEST';
    const url = error.config?.url || '';
    console.error(`[apiClient Error] ${method} ${url} :`, message);

    const apiError = new Error(message);
    apiError.status = status ?? null;
    return Promise.reject(apiError);
  }
);
