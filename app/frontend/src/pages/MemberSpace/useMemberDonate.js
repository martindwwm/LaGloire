import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';
import { useChargeQuote } from '../../hooks/useChargeQuote';
import {
  CHECKOUT_ORIGINS,
  DONATION_CURRENCIES,
  DONATION_PRESET_AMOUNTS,
} from '../../utils/constants';

export const UNIVERSAL_CURRENCY_SYMBOL = '¤';

export function getCurrencyMeta(currencyCode) {
  return DONATION_CURRENCIES.find((c) => c.code === currencyCode) || null;
}

export function useMemberDonate(user, onReload, selectedCurrency = '', onSelectCurrency) {
  const { t } = useTranslation();
  const initialMeta = getCurrencyMeta(selectedCurrency);
  const [bankTransfer, setBankTransfer] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      donationType: 'tithe',
      frequency: 'once',
      amount: initialMeta ? initialMeta.presets[1] : DONATION_PRESET_AMOUNTS[1],
      currency: selectedCurrency || '',
      paymentMethod: 'card',
      prayerIntention: '',
      wantsTaxReceipt: true,
    },
  });

  const form = watch();
  const activeCurrency = form.currency || selectedCurrency || '';
  const currencyMeta = getCurrencyMeta(activeCurrency);
  const activePresets = currencyMeta ? currencyMeta.presets : DONATION_PRESET_AMOUNTS;
  const currencySymbol = currencyMeta ? currencyMeta.symbol : UNIVERSAL_CURRENCY_SYMBOL;

  const { quote: chargeQuote } = useChargeQuote(form.amount, activeCurrency, form.paymentMethod);

  const updateField = (key, value) => {
    if (key === 'currency') {
      const nextMeta = getCurrencyMeta(value);
      const nextPresets = nextMeta ? nextMeta.presets : DONATION_PRESET_AMOUNTS;
      onSelectCurrency?.(value);
      setValue('currency', value);
      if (!nextPresets.includes(Number(form.amount))) {
        setValue('amount', nextPresets[1]);
      }
      return;
    }
    setValue(key, value);
  };

  const onSubmit = handleSubmit(async (values) => {
    const currencyToUse = values.currency || selectedCurrency || '';
    if (!currencyToUse) {
      toast.error(t('memberSpace.donations.currencyRequired'));
      return;
    }
    if (Number(values.amount) <= 0) return;

    try {
      const result = await apiService.createDonation(
        {
          ...values,
          currency: currencyToUse,
          amount: Number(values.amount),
          fullName: user.fullName,
          email: user.email,
          phone: user.phone || '',
          isAnonymous: false,
        },
        CHECKOUT_ORIGINS.MEMBER_SPACE
      );

      if (result.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }

      toast.success(`Offrande membre enregistrée (Réf. ${result.reference})`);
      setBankTransfer(result.bankTransfer || null);
      setValue('prayerIntention', '');
      await onReload();
    } catch (err) {
      toast.error(err?.message || "Impossible d'enregistrer l'offrande.");
    }
  });

  return {
    register,
    form: { ...form, currency: activeCurrency },
    activePresets,
    currencySymbol,
    chargeQuote,
    bankTransfer,
    clearBankTransfer: () => setBankTransfer(null),
    updateField,
    submitting: isSubmitting,
    handleSubmit: onSubmit,
  };
}
