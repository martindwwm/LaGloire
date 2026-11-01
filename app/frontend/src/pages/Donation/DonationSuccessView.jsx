import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common';
import pageStyles from './DonationPage.module.css';
import styles from './DonationSuccessView.module.css';

export function DonationSuccessView({ receipt, onBackHome, onNewDonation }) {
  const { t } = useTranslation();
  const formattedAmount = Number(receipt.payload.amount).toLocaleString('fr-FR');

  return (
    <div className={styles.successBox}>
      <div className={styles.successLeft}>
        <div className={styles.successIcon} aria-hidden="true">
          ✓
        </div>
        <h2 className={styles.successTitle}>
          {t('donationPage.success.title')}
        </h2>
        <p className={styles.successText}>
          {t('donationPage.success.thankYou')}{' '}
          <strong>
            {receipt.payload.options.isAnonymous
              ? t('donationPage.success.dearBenefactor')
              : receipt.payload.donor.fullName}
          </strong>{' '}
          {t('donationPage.success.messageMiddle')}{' '}
          <code className={styles.refCode}>
            {receipt.payload.donor.email}
          </code>
          .
        </p>

        <div className={styles.successActions}>
          <Button variant="primary" onClick={onBackHome}>
            {t('donationPage.success.returnHome')}
          </Button>
          <button
            type="button"
            className={pageStyles.backButton}
            onClick={onNewDonation}
          >
            {t('donationPage.success.newDonation')}
          </button>
        </div>
      </div>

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
            {formattedAmount} {receipt.currencySymbol} ({receipt.currencyCode}) ·{' '}
            {receipt.frequencyLabel}
          </span>
        </div>
        <div className={styles.receiptRow}>
          <span>{t('donationPage.success.paymentLabel')}</span>
          <span className={styles.receiptVal}>{receipt.paymentLabel}</span>
        </div>
        <div className={styles.receiptRow}>
          <span>{t('donationPage.success.taxLabel')}</span>
          <span className={styles.receiptVal}>
            {receipt.payload.options.wantsTaxReceipt
              ? t('donationPage.success.taxYes')
              : t('donationPage.success.taxNo')}
          </span>
        </div>
      </div>
    </div>
  );
}
