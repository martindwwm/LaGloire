import { useTranslation } from 'react-i18next';
import { Button } from '../../../components/common';
import { ONLINE_PAYMENT_METHOD } from '../../../utils/constants';
import { formatAmount, formatCurrencyAmount } from '../donationHelpers';
import styles from '../DonationPage.module.css';

export function DonationSummaryBar({
  selectedAmount,
  activeCurrencyMeta,
  activeTypeLabel,
  selectedFrequency,
  selectedPayment,
  chargeQuote,
  isQuoteLoading,
  isSubmitting,
}) {
  const { t } = useTranslation();
  const { symbol, code } = activeCurrencyMeta;
  const isOnline = selectedPayment === ONLINE_PAYMENT_METHOD;
  const showConversion = isOnline && chargeQuote?.converted;

  return (
    <div className={styles.footerBar}>
      <div className={styles.summaryLeft}>
        <span className={styles.summaryAmount}>
          {selectedAmount > 0
            ? formatAmount(selectedAmount, symbol)
            : `— ${symbol}`}
        </span>
        <div className={styles.summaryMeta}>
          <span className={styles.summaryTitle}>
            {activeTypeLabel} ·{' '}
            {t(`donationPage.frequencies.${selectedFrequency}`)} ({code})
          </span>
          <span className={styles.summarySub}>
            {t('donationPage.summaryPaymentPrefix')}{' '}
            {t(`donationPage.payments.${selectedPayment}`).toLowerCase()}
          </span>
          {showConversion && (
            <span className={styles.conversionNotice}>
              {t('donationPage.conversionNotice', {
                charged: formatCurrencyAmount(
                  chargeQuote.chargedAmount,
                  chargeQuote.chargedCurrency
                ),
              })}
            </span>
          )}
          {isOnline && isQuoteLoading && !showConversion && (
            <span className={styles.conversionNotice}>
              {t('donationPage.conversionLoading')}
            </span>
          )}
        </div>
      </div>
      <Button type="submit" variant="primary" size="lg" isLoading={isSubmitting}>
        {isOnline ? t('donationPage.payWithStripePrefix') : t('donationPage.submitPrefix')}{' '}
        {activeTypeLabel}
      </Button>
    </div>
  );
}
