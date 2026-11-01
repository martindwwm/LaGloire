import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';
import {
  DEFAULT_DONATION_CURRENCY,
  DEFAULT_DONATION_TYPE,
  DONATION_CURRENCIES,
  DONATION_PRESET_AMOUNTS,
} from '../../utils/constants';

const DEFAULT_VALUES = {
  donationType: DEFAULT_DONATION_TYPE,
  frequency: 'single',
  currency: DEFAULT_DONATION_CURRENCY,
  amount: 50,
  paymentMethod: 'card',
  fullName: '',
  email: '',
  phone: '',
  address: '',
  postalCode: '',
  city: '',
  wantsTaxReceipt: true,
  isAnonymous: false,
  prayerIntention: '',
};

export function useDonationForm(defaultDonationType = DEFAULT_DONATION_TYPE) {
  const { t } = useTranslation();
  const [receipt, setReceipt] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: { ...DEFAULT_VALUES, donationType: defaultDonationType },
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (defaultDonationType) {
      setValue('donationType', defaultDonationType, { shouldValidate: false });
    }
  }, [defaultDonationType, setValue]);

  const selectedType = useWatch({ control, name: 'donationType' });
  const selectedFrequency = useWatch({ control, name: 'frequency' });
  const selectedCurrencyCode = useWatch({ control, name: 'currency' });
  const rawAmount = useWatch({ control, name: 'amount' });
  const selectedAmount = Number(rawAmount) || 0;
  const selectedPayment = useWatch({ control, name: 'paymentMethod' });
  const wantsTaxReceipt = useWatch({ control, name: 'wantsTaxReceipt' });
  const isAnonymous = useWatch({ control, name: 'isAnonymous' });

  const activeCurrencyMeta =
    DONATION_CURRENCIES.find((item) => item.code === selectedCurrencyCode) ||
    DONATION_CURRENCIES[0];
  const activePresets = activeCurrencyMeta.presets || DONATION_PRESET_AMOUNTS;

  const handleCurrencyChange = (event) => {
    const nextCode = event.target.value;
    const nextCurrency =
      DONATION_CURRENCIES.find((item) => item.code === nextCode) ||
      DONATION_CURRENCIES[0];
    const prevIdx = activePresets.indexOf(Number(selectedAmount));
    setValue('currency', nextCode, { shouldValidate: true });
    const nextAmt =
      prevIdx !== -1 ? nextCurrency.presets[prevIdx] : nextCurrency.presets[1];
    if (nextAmt) setValue('amount', nextAmt, { shouldValidate: true });
  };

  const onSubmit = async (values) => {
    const result = await apiService.createDonation(values);
    setReceipt({
      ...result,
      typeLabel: t(`donationPage.types.${selectedType}.label`),
      frequencyLabel: t(`donationPage.frequencies.${selectedFrequency}`),
      currencySymbol: activeCurrencyMeta.symbol,
      currencyCode: activeCurrencyMeta.code,
      paymentLabel: t(`donationPage.payments.${selectedPayment}`),
    });
  };

  const handleNewDonation = () => {
    setReceipt(null);
    reset({ ...DEFAULT_VALUES, donationType: defaultDonationType });
  };

  return {
    receipt,
    register,
    setValue,
    errors,
    isSubmitting,
    selectedType,
    selectedFrequency,
    selectedCurrencyCode,
    selectedAmount,
    selectedPayment,
    wantsTaxReceipt,
    isAnonymous,
    activeCurrencyMeta,
    activePresets,
    handleCurrencyChange,
    submitHandler: handleSubmit(onSubmit),
    handleNewDonation,
  };
}
