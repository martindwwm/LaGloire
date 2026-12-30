import { useTranslation } from 'react-i18next';
import { DONATION_STATUSES, ONLINE_PAYMENT_METHOD } from '../../utils/constants';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import { printDonationReceipt } from './printMemberDocument';
import styles from './MemberSpaceTabs.module.css';

const CONFIRMED_STATUSES = new Set([DONATION_STATUSES.PAID, DONATION_STATUSES.VERIFIED]);
const FAILED_STATUSES = new Set([
  DONATION_STATUSES.FAILED,
  DONATION_STATUSES.EXPIRED,
  DONATION_STATUSES.CANCELLED,
]);

function getStatusBadgeClass(status) {
  if (CONFIRMED_STATUSES.has(status)) return styles.statusBadgeSuccess;
  if (FAILED_STATUSES.has(status)) return styles.statusBadgeDanger;
  return styles.statusBadgePending;
}

export function MemberDonationRow({ item, user, typeLabels, freqLabels, payLabels, statusLabels }) {
  const { t } = useTranslation();
  const typeLabel = typeLabels[item.donationType] || item.donationType;
  const paymentLabel = payLabels[item.paymentMethod] || item.paymentMethod || '—';
  const statusLabel = statusLabels[item.status] || statusLabels.registered || item.status;
  const isCard = item.paymentMethod === ONLINE_PAYMENT_METHOD;
  const hasConversion =
    Boolean(item.chargedCurrency) && item.chargedCurrency !== item.currency && item.chargedAmount != null;

  return (
    <tr>
      <td>
        <code className={styles.refBadge}>{item.reference}</code>
      </td>
      <td>
        <div className={styles.typeCell}>
          <strong>{typeLabel}</strong>
          <span className={styles.freqTag}>{freqLabels[item.frequency] || item.frequency}</span>
        </div>
        {item.prayerIntention && (
          <span className={styles.subNote}>« {item.prayerIntention} »</span>
        )}
      </td>
      <td className={styles.amountCell}>
        {Number(item.amount).toLocaleString()} {item.currency}
        {hasConversion && (
          <span className={styles.subNote}>
            → {Number(item.chargedAmount).toLocaleString()} {item.chargedCurrency}
          </span>
        )}
      </td>
      <td>
        <span className={styles.paymentPill}>
          <MemberSpaceIcon name={isCard ? 'creditCard' : 'landmark'} size={13} />
          <span>{paymentLabel}</span>
        </span>
      </td>
      <td>
        <span className={getStatusBadgeClass(item.status)}>{statusLabel}</span>
      </td>
      <td className={styles.dateCell}>{String(item.createdAt || '').slice(0, 10)}</td>
      <td>
        <button
          type="button"
          className={styles.linkBtn}
          onClick={() => printDonationReceipt(item, user, typeLabel, { statusLabel, paymentLabel })}
        >
          <MemberSpaceIcon name="print" size={14} />
          <span>{t('memberSpace.donations.printBtn')}</span>
        </button>
      </td>
    </tr>
  );
}
