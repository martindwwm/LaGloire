import { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { authStorage } from '../../api/authStorage';
import { apiService } from '../../api/endpoints';

const AUTO_REFRESH_INTERVAL_MS = 15000;

export function useAdminDashboard(enabled = true) {
  const { t } = useTranslation();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(enabled));
  const seenMessageIdsRef = useRef(null);
  const seenDonationIdsRef = useRef(null);
  const unauthorizedHandledRef = useRef(false);

  const notifyNewIncoming = useCallback(
    (overview) => {
      const messages = overview?.messages || [];
      const donations = overview?.donations || [];

      if (seenMessageIdsRef.current !== null) {
        const newMessages = messages.filter((m) => !seenMessageIdsRef.current.has(m.id));
        newMessages.slice(0, 2).forEach((m) => {
          toast.success(t('adminSpace.overview.newMessageToast', { name: m.name }));
        });
      }

      if (seenDonationIdsRef.current !== null) {
        const newDonations = donations.filter((d) => !seenDonationIdsRef.current.has(d.id));
        newDonations.slice(0, 2).forEach((d) => {
          toast.success(
            t('adminSpace.overview.newDonationToast', {
              name: d.donorName,
              amount: Number(d.amount).toLocaleString(),
              currency: d.currency,
            })
          );
        });
      }

      seenMessageIdsRef.current = new Set(messages.map((m) => m.id));
      seenDonationIdsRef.current = new Set(donations.map((d) => d.id));
    },
    [t]
  );

  const reload = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setLoading(true);
      try {
        const res = await apiService.getAdminOverview();
        unauthorizedHandledRef.current = false;
        notifyNewIncoming(res);
        setData(res);
      } catch (err) {
        if (err?.status === 401) {
          if (!unauthorizedHandledRef.current) {
            unauthorizedHandledRef.current = true;
            toast.error(err?.message || 'Votre session administrateur a expiré.');
            authStorage.clearSession();
          }
          return;
        }
        if (!silent) {
          toast.error(err?.message || 'Impossible de charger la console admin.');
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [notifyNewIncoming]
  );

  useEffect(() => {
    unauthorizedHandledRef.current = false;
    if (!enabled) return undefined;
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
  }, [enabled, reload]);

  const runMutation = async (promise, successMsg) => {
    try {
      await promise;
      if (successMsg) toast.success(successMsg);
      await reload();
    } catch (err) {
      toast.error(err?.message || 'Opération refusée.');
    }
  };

  return {
    data,
    loading,
    reload,
    updateMember: (id, payload, msg) => runMutation(apiService.updateAdminMember(id, payload), msg),
    deleteMember: (id) => runMutation(apiService.deleteAdminMember(id), t('adminSpace.members.deletedToast')),
    updateDonationStatus: (id, status) =>
      runMutation(apiService.updateAdminDonationStatus(id, status), t('adminSpace.donations.updatedToast')),
    deleteDonation: (id) => runMutation(apiService.deleteAdminDonation(id), t('adminSpace.donations.deletedToast')),
    toggleMessage: (id) => runMutation(apiService.toggleAdminMessageStatus(id), t('adminSpace.messages.updatedToast')),
    replyMessage: (id, reply) =>
      runMutation(apiService.replyToAdminMessage(id, reply), t('adminSpace.messages.replySentToast')),
    deleteMessage: (id) => runMutation(apiService.deleteAdminMessage(id), t('adminSpace.messages.deletedToast')),
    toggleSubscriber: (id) =>
      runMutation(apiService.toggleAdminSubscriberStatus(id), t('adminSpace.newsletter.updatedToast')),
    deleteSubscriber: (id) =>
      runMutation(apiService.deleteAdminSubscriber(id), t('adminSpace.newsletter.deletedToast')),
    broadcastNewsletter: async (payload) => {
      try {
        const res = await apiService.sendAdminNewsletterBroadcast(payload);
        toast.success(
          t('adminSpace.newsletter.broadcastSentToast', { count: res?.sentCount ?? 0 })
        );
        await reload({ silent: true });
        return res;
      } catch (err) {
        toast.error(err?.message || 'Impossible d’envoyer la newsletter.');
        throw err;
      }
    },
    updateDailyWord: (payload) =>
      runMutation(apiService.updateAdminDailyWord(payload), t('adminSpace.overview.dailyWordSavedToast')),
    createEvent: async (payload) => {
      try {
        const res = await apiService.createAdminEvent(payload);
        if (res?.newsletterEmailSent) {
          toast.success(
            t('adminSpace.events.createdAndEmailedToast', {
              count: res.newsletterSentCount ?? 0,
            })
          );
        } else if (res?.event?.includeInNewsletter) {
          toast.success(t('adminSpace.events.createdWithNewsletterToast'));
        } else {
          toast.success(t('adminSpace.events.createdToast'));
        }
        await reload({ silent: true });
      } catch (err) {
        toast.error(err?.message || 'Opération refusée.');
      }
    },
    deleteEvent: (id) =>
      runMutation(apiService.deleteAdminEvent(id), t('adminSpace.events.deletedToast')),
  };
}
