import { useEffect } from 'react';
import toast, { Toaster, useToasterStore } from 'react-hot-toast';

const DEFAULT_TOAST_DURATION_MS = 2600;
const REMOVE_DELAY_MS = 300;

/**
 * Conteneur global de notifications `react-hot-toast` aux couleurs LaGloire.
 * Garantit la fermeture et la suppression automatique des notifications même lors
 * des changements de route ou après fermeture d'une modale sous le curseur.
 */
export function AppToaster() {
  const { toasts } = useToasterStore();

  useEffect(() => {
    const timers = [];

    toasts.forEach((t, index) => {
      if (index > 0 && t.visible) {
        toast.dismiss(t.id);
      }

      if (t.visible) {
        const duration =
          typeof t.duration === 'number' && t.duration > 0 && t.duration < 10000
            ? t.duration
            : DEFAULT_TOAST_DURATION_MS;
        const elapsed = Date.now() - (t.createdAt || Date.now());
        const remaining = Math.max(400, duration - elapsed);

        timers.push(
          window.setTimeout(() => {
            toast.dismiss(t.id);
          }, remaining)
        );
        timers.push(
          window.setTimeout(() => {
            toast.remove(t.id);
          }, remaining + REMOVE_DELAY_MS)
        );
      } else {
        timers.push(
          window.setTimeout(() => {
            toast.remove(t.id);
          }, REMOVE_DELAY_MS)
        );
      }
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [toasts]);

  return (
    <Toaster
      position="top-center"
      gutter={10}
      containerStyle={{
        top: 24,
        zIndex: 2100,
      }}
      toastOptions={{
        duration: DEFAULT_TOAST_DURATION_MS,
        style: {
          background: '#0d1938',
          color: '#f8fafc',
          border: '1px solid rgba(251, 191, 36, 0.35)',
          borderRadius: '12px',
          padding: '12px 16px',
          fontSize: '0.9rem',
          fontWeight: 600,
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65)',
        },
        success: {
          duration: DEFAULT_TOAST_DURATION_MS,
          iconTheme: {
            primary: '#fbbf24',
            secondary: '#040816',
          },
        },
        error: {
          duration: 3400,
          iconTheme: {
            primary: '#f87171',
            secondary: '#040816',
          },
        },
      }}
    />
  );
}
