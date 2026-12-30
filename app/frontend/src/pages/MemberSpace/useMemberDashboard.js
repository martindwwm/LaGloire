import { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { authStorage } from '../../api/authStorage';
import { apiService } from '../../api/endpoints';

const AUTO_REFRESH_INTERVAL_MS = 15000;

/**
 * Charge et synchronise les données complètes de l'Espace Membre
 * (`GET /api/member/dashboard`) via le cookie HttpOnly, avec détection
 * en direct des nouvelles notifications administrateur et déconnexion auto sur 401.
 */
export function useMemberDashboard(user) {
  const userId = user?.id ?? null;
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(Boolean(userId));
  const [error, setError] = useState('');
  const seenNotificationIdsRef = useRef(null);
  const unauthorizedHandledRef = useRef(false);

  const notifyIncomingAlerts = useCallback((data) => {
    const serverNotifs = data?.notifications || [];
    if (seenNotificationIdsRef.current !== null) {
      const freshUnread = serverNotifs.filter(
        (n) => !n.isRead && !seenNotificationIdsRef.current.has(n.id)
      );
      freshUnread.slice(0, 2).forEach((n) => {
        toast.success(`${n.title} — ${n.body}`);
      });
    }
    seenNotificationIdsRef.current = new Set(serverNotifs.map((n) => n.id));
  }, []);

  const reload = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) {
        setLoading(true);
        setError('');
      }
      try {
        const data = await apiService.getMemberDashboard();
        unauthorizedHandledRef.current = false;
        notifyIncomingAlerts(data);
        setDashboard(data);
      } catch (err) {
        if (err?.status === 401) {
          if (!unauthorizedHandledRef.current) {
            unauthorizedHandledRef.current = true;
            toast.error(err?.message || 'Votre session a expiré ou a été suspendue.');
            authStorage.clearSession();
          }
          return;
        }
        if (!silent) {
          setError(err?.message || 'Impossible de charger votre espace membre.');
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [notifyIncomingAlerts]
  );

  useEffect(() => {
    seenNotificationIdsRef.current = null;
    unauthorizedHandledRef.current = false;
    if (!userId) return undefined;

    reload();

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        reload({ silent: true });
      }
    }, AUTO_REFRESH_INTERVAL_MS);

    const handleFocus = () => reload({ silent: true });
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        reload({ silent: true });
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [userId, reload]);

  return { dashboard: userId ? dashboard : null, loading, error, reload };
}
