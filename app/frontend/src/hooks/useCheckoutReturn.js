import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiService } from '../api/endpoints';
import { CHECKOUT_RETURN } from '../utils/constants';

/**
 * Intercepte le retour depuis Stripe Checkout (`?checkout=success&session_id=...`
 * ou `?checkout=cancelled`), vérifie le statut côté backend puis nettoie l'URL.
 */
export function useCheckoutReturn({ onSuccess, onCancelled, onError }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [verifying, setVerifying] = useState(false);
  const handledKeyRef = useRef(null);

  const checkoutState = searchParams.get(CHECKOUT_RETURN.STATUS_PARAM);
  const sessionId = searchParams.get(CHECKOUT_RETURN.SESSION_PARAM);

  useEffect(() => {
    if (!checkoutState) return;

    const key = `${checkoutState}:${sessionId || ''}`;
    if (handledKeyRef.current === key) return;
    handledKeyRef.current = key;

    // Nettoie les paramètres Stripe de l'URL sans ajouter d'entrée dans l'historique.
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete(CHECKOUT_RETURN.STATUS_PARAM);
    nextParams.delete(CHECKOUT_RETURN.SESSION_PARAM);
    setSearchParams(nextParams, { replace: true });

    if (checkoutState === CHECKOUT_RETURN.CANCELLED) {
      onCancelled?.();
      return;
    }

    if (checkoutState !== CHECKOUT_RETURN.SUCCESS || !sessionId) {
      return;
    }

    let active = true;
    setVerifying(true);

    apiService
      .getCheckoutStatus(sessionId)
      .then((details) => {
        if (active) {
          onSuccess?.(details);
        }
      })
      .catch((error) => {
        if (active) {
          onError?.(error);
        }
      })
      .finally(() => {
        if (active) {
          setVerifying(false);
        }
      });

    return () => {
      active = false;
    };
  }, [checkoutState, sessionId, searchParams, setSearchParams, onSuccess, onCancelled, onError]);

  return { verifying };
}
