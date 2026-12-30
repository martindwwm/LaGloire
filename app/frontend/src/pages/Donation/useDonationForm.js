import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';
import { useChargeQuote } from '../../hooks/useChargeQuote';
import { useCheckoutReturn } from '../../hooks/useCheckoutReturn';
import {
  CHECKOUT_ORIGINS,
  DEFAULT_DONATION_TYPE,
  DONATION_STATUSES,
} from '../../utils/constants';
import {
  buildDefaultValues,
  buildReceipt,
  findCurrency,
  getAmountForCurrency,
  getTypeKeyPrefix,
  toDonorSummary,
  toReceiptDetails,
  VALIDATE,
} from './donationHelpers';
import { useDonationWatch } from './hooks/useDonationWatch';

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
    defaultValues: buildDefaultValues(defaultDonationType),
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (defaultDonationType) {
      setValue('donationType', defaultDonationType, { shouldValidate: false });
    }
  }, [defaultDonationType, setValue]);

  const watched = useDonationWatch(control);
  const { selectedAmount, activePresets } = watched;

  const { quote: chargeQuote, isLoading: isQuoteLoading } = useChargeQuote(
    watched.selectedAmount,
    watched.selectedCurrencyCode,
    watched.selectedPayment
  );

  const handleCheckoutSuccess = useCallback(
    (details) => {
      setReceipt(buildReceipt(details, null, t));
      const isPaid = details.status === DONATION_STATUSES.PAID;
      toast.success(
        isPaid
          ? t('donationPage.checkoutSuccessToast', { reference: details.reference })
          : t('donationPage.checkoutPendingToast', { reference: details.reference })
      );
    },
    [t]
  );

  const handleCheckoutCancelled = useCallback(() => {
    toast(t('donationPage.checkoutCancelledToast'));
  }, [t]);

  const handleCheckoutError = useCallback(
    (error) => {
      toast.error(error?.message || t('donationPage.checkoutVerifyError'));
    },
    [t]
  );

  const { verifying: isVerifyingCheckout } = useCheckoutReturn({
    onSuccess: handleCheckoutSuccess,
    onCancelled: handleCheckoutCancelled,
    onError: handleCheckoutError,
  });

  const handleCurrencyChange = (event) => {
    const nextCode = event.target.value;
    const nextCurrency = findCurrency(nextCode);
    setValue('currency', nextCode, VALIDATE);
    const nextAmt = getAmountForCurrency(activePresets, selectedAmount, nextCurrency);
    if (nextAmt) setValue('amount', nextAmt, VALIDATE);
  };

  const activeTypeLabel = t(
    `${getTypeKeyPrefix(watched.selectedType, watched.selectedSacrificeSubtype)}.label`
  );

  const onSubmit = async (values) => {
    try {
      const result = await apiService.createDonation(values, CHECKOUT_ORIGINS.DONATION_PAGE);

      if (result.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }

      toast.success(t('donationPage.registeredToast', { reference: result.reference }));
      setReceipt(buildReceipt(toReceiptDetails(result), toDonorSummary(result.payload), t));
    } catch (error) {
      toast.error(error.message || t('donationPage.submitError'));
    }
  };

  const handleNewDonation = () => {
    setReceipt(null);
    reset(buildDefaultValues(defaultDonationType));
  };

  return {
    ...watched,
    receipt,
    chargeQuote,
    isQuoteLoading,
    isVerifyingCheckout,
    register,
    setValue,
    errors,
    isSubmitting,
    activeTypeLabel,
    handleCurrencyChange,
    submitHandler: handleSubmit(onSubmit),
    handleNewDonation,
  };
}
