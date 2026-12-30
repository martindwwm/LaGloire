import { useWatch } from 'react-hook-form';
import { DONATION_PRESET_AMOUNTS } from '../../../utils/constants';
import { findCurrency } from '../donationHelpers';

/** Subscribes to every form field the UI needs to react to. */
export function useDonationWatch(control) {
  const selectedType = useWatch({ control, name: 'donationType' });
  const selectedSacrificeSubtype = useWatch({
    control,
    name: 'sacrificeSubtype',
  });
  const selectedFrequency = useWatch({ control, name: 'frequency' });
  const selectedCurrencyCode = useWatch({ control, name: 'currency' });
  const rawAmount = useWatch({ control, name: 'amount' });
  const selectedPayment = useWatch({ control, name: 'paymentMethod' });
  const wantsTaxReceipt = useWatch({ control, name: 'wantsTaxReceipt' });
  const isAnonymous = useWatch({ control, name: 'isAnonymous' });

  const activeCurrencyMeta = findCurrency(selectedCurrencyCode);
  const activePresets = activeCurrencyMeta.presets || DONATION_PRESET_AMOUNTS;

  return {
    selectedType,
    selectedSacrificeSubtype,
    selectedFrequency,
    selectedCurrencyCode,
    selectedAmount: Number(rawAmount) || 0,
    selectedPayment,
    wantsTaxReceipt,
    isAnonymous,
    activeCurrencyMeta,
    activePresets,
  };
}
