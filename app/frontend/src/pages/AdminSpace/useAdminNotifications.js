import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const getStorageKey = (adminId) => `lagloire_admin_notif_read_${adminId || 'admin'}`;

/**
 * Agrège les alertes administrateur (prières en attente, dons récents, nouveaux membres)
 * avec suivi persistant des éléments lus.
 */
export function useAdminNotifications(adminUser, data) {
  const { t } = useTranslation();
  const adminId = adminUser?.id;

  const [readIds, setReadIds] = useState(() => {
    try {
      const saved = window.localStorage.getItem(getStorageKey(adminId));
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(getStorageKey(adminId));
      setReadIds(saved ? JSON.parse(saved) : []);
    } catch {
      setReadIds([]);
    }
  }, [adminId]);

  const persistReadIds = useCallback(
    (updater) => {
      setReadIds((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        try {
          window.localStorage.setItem(getStorageKey(adminId), JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });
    },
    [adminId]
  );

  const items = useMemo(() => {
    const list = [];
    const messages = data?.messages || [];
    const donations = data?.donations || [];
    const members = data?.members || [];
    const events = data?.events || [];

    events
      .filter((ev) => ev.includeInNewsletter)
      .slice(0, 4)
      .forEach((ev) => {
        list.push({
          id: `adm-nl-ev-${ev.id}`,
          icon: 'events',
          title: t('adminSpace.notifications.eventAddedNewsletterTitle', { title: ev.title }),
          body: ev.newsletterSent
            ? t('adminSpace.notifications.eventAddedNewsletterSentBody', { date: ev.eventDate })
            : t('adminSpace.notifications.eventAddedNewsletterReadyBody', { date: ev.eventDate }),
          date: String(ev.createdAt || '').slice(0, 16),
          sortKey: String(ev.createdAt || ''),
          targetTab: 'newsletter',
          targetItemId: ev.id,
        });
      });

    messages
      .filter((m) => m.status !== 'answered')
      .slice(0, 5)
      .forEach((m) => {
        list.push({
          id: `adm-msg-${m.id}`,
          icon: 'messages',
          title: t('adminSpace.notifications.newMessageTitle', { name: m.name }),
          body: m.message.length > 65 ? `${m.message.slice(0, 65)}…` : m.message,
          date: String(m.createdAt || '').slice(0, 16),
          sortKey: String(m.createdAt || ''),
          targetTab: 'messages',
          targetItemId: m.id,
        });
      });

    donations.slice(0, 4).forEach((d) => {
      const isPending = d.status !== 'verified' && d.status !== 'paid';
      list.push({
        id: `adm-don-${d.id}-${d.status}`,
        icon: 'donations',
        title: isPending
          ? t('adminSpace.notifications.pendingDonationTitle', { name: d.donorName })
          : t('adminSpace.notifications.confirmedDonationTitle', { name: d.donorName }),
        body: `${Number(d.amount).toLocaleString()} ${d.currency} · ${d.reference}`,
        date: String(d.createdAt || '').slice(0, 16),
        sortKey: String(d.createdAt || ''),
        targetTab: 'donations',
        targetItemId: d.id,
      });
    });

    members.slice(0, 3).forEach((m) => {
      list.push({
        id: `adm-mem-${m.id}`,
        icon: 'members',
        title: t('adminSpace.notifications.newMemberTitle', { name: m.fullName }),
        body: m.email,
        date: String(m.createdAt || '').slice(0, 16),
        sortKey: String(m.createdAt || ''),
        targetTab: 'members',
        targetItemId: m.id,
      });
    });

    list.sort((a, b) => b.sortKey.localeCompare(a.sortKey));

    return list.map((item) => ({
      ...item,
      isRead: readIds.includes(item.id),
    }));
  }, [data, readIds, t]);

  const unreadCount = items.filter((i) => !i.isRead).length;
  const markAllRead = useCallback(
    () => persistReadIds(items.map((i) => i.id)),
    [items, persistReadIds]
  );
  const markOneRead = useCallback(
    (id) => persistReadIds((prev) => (prev.includes(id) ? prev : [...prev, id])),
    [persistReadIds]
  );

  return { items, unreadCount, markAllRead, markOneRead };
}
