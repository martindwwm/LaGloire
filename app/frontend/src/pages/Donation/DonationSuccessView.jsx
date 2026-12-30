import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common';
import { DONATION_STATUSES } from '../../utils/constants';
import { BankTransferInstructionsCard } from './BankTransferInstructionsCard';
import { DonationReceiptCard } from './DonationReceiptCard';
import pageStyles from './DonationPage.module.css';
import styles from './DonationSuccessView.module.css';

export function DonationSuccessView({ receipt, onBackHome, onNewDonation }) {
  const { t } = useTranslation();
  const formattedAmount = Number(receipt.amount).toLocaleString('fr-FR');
  const donorLabel = receipt.donorName || t('donationPage.success.dearBenefactor');
  const isPaid = receipt.status === DONATION_STATUSES.PAID;
  const isPending = receipt.status === DONATION_STATUSES.PENDING_PAYMENT;

  return (
    <div className={styles.successBox}>
      <div className={styles.successLeft}>
        <div className={styles.successIcon} aria-hidden="true">✓</div>
        <h2 className={styles.successTitle}>{t('donationPage.success.title')}</h2>
        <p className={styles.successText}>
          {t('donationPage.success.thankYou')} <strong>{donorLabel}</strong>{' '}
          {receipt.donorEmail ? (
            <>
              {t('donationPage.success.messageMiddle')}{' '}
              <code className={styles.refCode}>{receipt.donorEmail}</code>.
            </>
          ) : isPaid ? (
            t('donationPage.success.paidMessage')
          ) : isPending ? (
            t('donationPage.success.pendingMessage')
          ) : (
            t('donationPage.success.genericMessage')
          )}
        </p>

        <div className={styles.successActions}>
          <Button variant="primary" onClick={onBackHome}>
            {t('donationPage.success.returnHome')}
          </Button>
          <button type="button" className={pageStyles.backButton} onClick={onNewDonation}>
            {t('donationPage.success.newDonation')}
          </button>
        </div>
      </div>

      <div className={styles.successRight}>
        <DonationReceiptCard receipt={receipt} formattedAmount={formattedAmount} />
        <BankTransferInstructionsCard instructions={receipt.bankTransfer} />
      </div>
    </div>
  );
}
