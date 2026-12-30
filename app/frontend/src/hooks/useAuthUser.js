import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import i18n from '../i18n';
import { AUTH_CHANGE_EVENT, authStorage } from '../api/authStorage';
import { apiService } from '../api/endpoints';

/**
 * Synchronise le membre connecté via le cookie HttpOnly (`GET /api/auth/me`)
 * et expose l'action de déconnexion (`POST /api/auth/logout`).
 */
export function useAuthUser() {
  const [user, setUser] = useState(() => authStorage.getUser());

  useEffect(() => {
    const sync = () => setUser(authStorage.getUser());
    window.addEventListener(AUTH_CHANGE_EVENT, sync);

    if (authStorage.getUser()) {
      apiService.getMe().catch(() => authStorage.clearSession());
    }

    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, sync);
    };
  }, []);

  const logout = useCallback(async () => {
    await apiService.logoutMember();
    toast.dismiss();
    toast.success(i18n.t('memberSpace.logoutSuccess', { defaultValue: 'Vous êtes déconnecté.' }), {
      id: 'auth-logout',
    });
  }, []);

  return { user, logout };
}
