import { useEffect, useState } from 'react';
import { apiService } from '../api/endpoints';
import { ONLINE_PAYMENT_METHOD } from '../utils/constants';

const QUOTE_DEBOUNCE_MS = 300;

/**
 * Récupère l'aperçu du montant réellement débité via Stripe (conversion de devise incluse)
 * dès que le moyen de paiement en ligne est sélectionné.
 */
export function useChargeQuote(amount, currency, paymentMethod) {
  const [quote, setQuote] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const numericAmount = Number(amount);
  const shouldFetch =
    paymentMethod === ONLINE_PAYMENT_METHOD &&
    Boolean(currency) &&
    Number.isFinite(numericAmount) &&
    numericAmount > 0;

  useEffect(() => {
    if (!shouldFetch) {
      setQuote(null);
      setIsLoading(false);
      return undefined;
    }

    let cancelled = false;
    setIsLoading(true);

    const timerId = window.setTimeout(async () => {
      try {
        const result = await apiService.getChargeQuote(numericAmount, currency);
        if (!cancelled) {
          setQuote(result);
        }
      } catch {
        if (!cancelled) {
          setQuote(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }, QUOTE_DEBOUNCE_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [shouldFetch, numericAmount, currency]);

  return { quote, isLoading };
}
