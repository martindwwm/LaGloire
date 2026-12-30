import { useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import styles from './DonationSuccessView.module.css';

function CopyButton({ value, fieldKey, copiedKey, onCopy, label, copiedLabel }) {
  const isCopied = copiedKey === fieldKey;

  return (
    <button
      type="button"
      className={styles.copyBtn}
      onClick={() => onCopy(fieldKey, value)}
    >
      {isCopied ? copiedLabel : label}
    </button>
  );
}

/**
 * Affiche les coordonnées bancaires de l'association (IBAN, BIC, référence)
 * avec boutons de copie rapide pour un don par virement bancaire.
 */
export function BankTransferInstructionsCard({ instructions, onClose }) {
  const { t } = useTranslation();
  const [copiedKey, setCopiedKey] = useState(null);

  if (!instructions) return null;

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(t('donationPage.bankTransfer.copiedToast'));
      window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2000);
    } catch {
      toast.error(t('donationPage.bankTransfer.copyErrorToast'));
    }
  };

  const copyLabel = t('donationPage.bankTransfer.copyBtn');
  const copiedLabel = t('donationPage.bankTransfer.copiedBtn');

  return (
    <div className={styles.bankCard}>
      <div className={styles.bankHeader}>
        <div>
          <h3 className={styles.bankTitle}>{t('donationPage.bankTransfer.title')}</h3>
          <p className={styles.bankSubtitle}>{t('donationPage.bankTransfer.subtitle')}</p>
        </div>
        {onClose && (
          <button type="button" className={styles.copyBtn} onClick={onClose}>
            {t('donationPage.bankTransfer.closeBtn')}
          </button>
        )}
      </div>

      <div className={styles.bankRows}>
        <div className={styles.receiptRow}>
          <span>{t('donationPage.bankTransfer.holderLabel')}</span>
          <span className={styles.receiptVal}>{instructions.accountHolder}</span>
        </div>

        {instructions.bankName && (
          <div className={styles.receiptRow}>
            <span>{t('donationPage.bankTransfer.bankLabel')}</span>
            <span className={styles.receiptVal}>{instructions.bankName}</span>
          </div>
        )}

        <div className={styles.receiptRow}>
          <span>{t('donationPage.bankTransfer.ibanLabel')}</span>
          <span className={styles.copyableVal}>
            <code className={styles.monoCode}>{instructions.iban}</code>
            <CopyButton
              value={instructions.iban.replace(/\s+/g, '')}
              fieldKey="iban"
              copiedKey={copiedKey}
              onCopy={handleCopy}
              label={copyLabel}
              copiedLabel={copiedLabel}
            />
          </span>
        </div>

        {instructions.bic && (
          <div className={styles.receiptRow}>
            <span>{t('donationPage.bankTransfer.bicLabel')}</span>
            <span className={styles.copyableVal}>
              <code className={styles.monoCode}>{instructions.bic}</code>
              <CopyButton
                value={instructions.bic}
                fieldKey="bic"
                copiedKey={copiedKey}
                onCopy={handleCopy}
                label={copyLabel}
                copiedLabel={copiedLabel}
              />
            </span>
          </div>
        )}

        <div className={styles.receiptRow}>
          <span>{t('donationPage.bankTransfer.referenceLabel')}</span>
          <span className={styles.copyableVal}>
            <code className={styles.refCode}>{instructions.reference}</code>
            <CopyButton
              value={instructions.reference}
              fieldKey="ref"
              copiedKey={copiedKey}
              onCopy={handleCopy}
              label={copyLabel}
              copiedLabel={copiedLabel}
            />
          </span>
        </div>
      </div>

      <p className={styles.bankFootnote}>{t('donationPage.bankTransfer.footnote')}</p>
    </div>
  );
}
