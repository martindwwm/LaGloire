import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';

const getStorageKey = (userId) => `lagloire_notif_read_${userId || 'guest'}`;

export function useMemberNotifications(user, dashboard) {
  const { t } = useTranslation();
  const userId = user?.id;

  const [localReadIds, setLocalReadIds] = useState(() => {
    try {
      const saved = window.localStorage.getItem(getStorageKey(userId));
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Lecture optimiste des notifications persistées côté serveur
  const [optimisticServerReadIds, setOptimisticServerReadIds] = useState([]);

  useEffect(() => {
    setOptimisticServerReadIds([]);
    try {
      const saved = window.localStorage.getItem(getStorageKey(userId));
      setLocalReadIds(saved ? JSON.parse(saved) : []);
    } catch {
      setLocalReadIds([]);
    }
  }, [userId]);

  const persistLocalReadIds = useCallback(
    (updater) => {
      setLocalReadIds((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        try {
          window.localStorage.setItem(getStorageKey(userId), JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });
    },
    [userId]
  );

  const items = useMemo(() => {
    const serverItems = (dashboard?.notifications || []).map((n) => ({
      id: `srv-${n.id}`,
      serverId: n.id,
      icon: n.icon || 'verified',
      title: n.title,
      body: n.body,
      date: String(n.createdAt || '').slice(0, 16),
      targetTab: n.targetTab || 'overview',
      isRead: Boolean(n.isRead) || optimisticServerReadIds.includes(n.id),
    }));

    const localItems = [];
    if (dashboard && !dashboard.newsletterSubscribed) {
      localItems.push({
        id: 'nl-prompt',
        icon: 'mail',
        title: t('memberSpace.stats.newsletterStatus'),
        body: t('memberSpace.notifications.newsletterPrompt'),
        date: 'Info',
        targetTab: 'profile',
      });
    }

    localItems.push({
      id: `welcome-${user?.id || 1}`,
      icon: 'verified',
      title: t('memberSpace.notifications.welcomeTitle'),
      body: t('memberSpace.notifications.welcomeBody'),
      date: String(user?.createdAt || '').slice(0, 10),
      targetTab: 'overview',
    });

    const mappedLocal = localItems.map((item) => ({
      ...item,
      isRead: localReadIds.includes(item.id),
    }));

    return [...serverItems, ...mappedLocal];
  }, [dashboard, user, localReadIds, optimisticServerReadIds, t]);

  const unreadCount = items.filter((i) => !i.isRead).length;

  const markOneRead = useCallback(
    (id) => {
      const target = items.find((i) => i.id === id);
      if (!target || target.isRead) return;

      if (target.serverId) {
        setOptimisticServerReadIds((prev) =>
          prev.includes(target.serverId) ? prev : [...prev, target.serverId]
        );
        apiService.markMemberNotificationRead(target.serverId).catch(() => {});
        return;
      }

      persistLocalReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    [items, persistLocalReadIds]
  );

  const markAllRead = useCallback(() => {
    const unreadServerIds = items
      .filter((i) => i.serverId && !i.isRead)
      .map((i) => i.serverId);

    if (unreadServerIds.length > 0) {
      setOptimisticServerReadIds((prev) => [...new Set([...prev, ...unreadServerIds])]);
      apiService.markAllMemberNotificationsRead().catch(() => {});
    }

    const localIds = items.filter((i) => !i.serverId).map((i) => i.id);
    persistLocalReadIds((prev) => [...new Set([...prev, ...localIds])]);
  }, [items, persistLocalReadIds]);

  return { items, unreadCount, markAllRead, markOneRead };
}
