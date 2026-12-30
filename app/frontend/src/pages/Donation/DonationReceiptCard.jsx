import { useTranslation } from 'react-i18next';
import styles from './DonationSuccessView.module.css';

export function DonationReceiptCard({ receipt, formattedAmount }) {
  const { t } = useTranslation();

  return (
    <div className={styles.receiptCard}>
      <div className={styles.receiptRow}>
        <span>{t('donationPage.success.refLabel')}</span>
        <code className={styles.refCode}>{receipt.reference}</code>
      </div>
      <div className={styles.receiptRow}>
        <span>{t('donationPage.success.typeLabel')}</span>
        <span className={styles.receiptVal}>{receipt.typeLabel}</span>
      </div>
      <div className={styles.receiptRow}>
        <span>{t('donationPage.success.amountFreqLabel')}</span>
        <span className={styles.receiptVal}>
          {formattedAmount} {receipt.currencySymbol} ({receipt.currencyCode}) · {receipt.frequencyLabel}
        </span>
      </div>
      {receipt.chargedLabel && (
        <div className={styles.receiptRow}>
          <span>{t('donationPage.success.chargedLabel')}</span>
          <span className={styles.receiptVal}>{receipt.chargedLabel}</span>
        </div>
      )}
      <div className={styles.receiptRow}>
        <span>{t('donationPage.success.paymentLabel')}</span>
        <span className={styles.receiptVal}>{receipt.paymentLabel}</span>
      </div>
      <div className={styles.receiptRow}>
        <span>{t('donationPage.success.taxLabel')}</span>
        <span className={styles.receiptVal}>
          {receipt.wantsTaxReceipt
            ? t('donationPage.success.taxYes')
            : t('donationPage.success.taxNo')}
        </span>
      </div>
    </div>
  );
}
