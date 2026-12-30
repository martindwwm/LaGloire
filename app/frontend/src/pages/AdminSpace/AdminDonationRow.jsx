import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '../../components/common';
import { DONATION_STATUSES } from '../../utils/constants';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { printDonationReceipt } from '../MemberSpace/printMemberDocument';
import { AdminRowActionsMenu } from './AdminRowActionsMenu';
import adminStyles from './AdminSpace.module.css';

const STATUS_LABEL_KEYS = {
  [DONATION_STATUSES.VERIFIED]: 'adminSpace.donations.statusVerified',
  [DONATION_STATUSES.PAID]: 'adminSpace.donations.statusPaid',
  [DONATION_STATUSES.PENDING_PAYMENT]: 'adminSpace.donations.statusPendingPayment',
  [DONATION_STATUSES.FAILED]: 'adminSpace.donations.statusFailed',
  [DONATION_STATUSES.EXPIRED]: 'adminSpace.donations.statusExpired',
  [DONATION_STATUSES.REGISTERED]: 'adminSpace.donations.statusRegistered',
};

export function AdminDonationRow({
  item,
  isHighlighted = false,
  typeLabel,
  onUpdateStatus,
  onDeleteDonation,
}) {
  const { t } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const isConfirmed =
    item.status === DONATION_STATUSES.VERIFIED || item.status === DONATION_STATUSES.PAID;
  const isVerified = item.status === DONATION_STATUSES.VERIFIED;
  const statusLabel = t(STATUS_LABEL_KEYS[item.status] || 'adminSpace.donations.statusRegistered');
  const hasConversion =
    Boolean(item.chargedCurrency) && item.chargedCurrency !== item.currency;

  const menuItems = [
    {
      id: 'toggle-status',
      icon: 'verified',
      label: isVerified ? t('adminSpace.donations.unverifyBtn') : t('adminSpace.donations.verifyBtn'),
      onClick: () => onUpdateStatus(item.id, isVerified ? 'registered' : 'verified'),
    },
    {
      id: 'print',
      icon: 'print',
      label: t('adminSpace.donations.printReceiptBtn'),
      onClick: () =>
        printDonationReceipt(
          item,
          { id: item.memberId, fullName: item.donorName, email: item.donorEmail },
          typeLabel
        ),
    },
    {
      id: 'delete',
      icon: 'trash',
      label: t('adminSpace.donations.deleteBtn'),
      danger: true,
      dividerBefore: true,
      onClick: () => setConfirmOpen(true),
    },
  ];

  return (
    <tr className={isHighlighted ? tabStyles.highlightedRow : undefined}>
      <td>
        {isHighlighted && (
          <span
            className={tabStyles.newFocusCornerDot}
            title={t('adminSpace.notifications.newRequestBadge')}
            aria-label={t('adminSpace.notifications.newRequestBadge')}
          />
        )}
        <code className={tabStyles.refBadge}>{item.reference}</code>
      </td>
      <td className={tabStyles.donorCell}>
        <strong title={item.donorName}>{item.donorName}</strong>
        <span className={tabStyles.subNote} title={item.donorEmail}>{item.donorEmail}</span>
      </td>
      <td className={tabStyles.typeTextCell}>
        <span>{typeLabel}</span>
        {item.prayerIntention && (
          <span className={tabStyles.subNote} title={item.prayerIntention}>
            « {item.prayerIntention} »
          </span>
        )}
      </td>
      <td className={tabStyles.amountCell}>
        {Number(item.amount).toLocaleString()} {item.currency}
        {hasConversion && (
          <span className={tabStyles.subNote}>
            → {Number(item.chargedAmount).toLocaleString()} {item.chargedCurrency}
          </span>
        )}
      </td>
      <td>
        <span className={isConfirmed ? adminStyles.badgeVerified : adminStyles.badgePending}>
          {statusLabel}
        </span>
      </td>
      <td className={tabStyles.dateCell}>{String(item.createdAt || '').slice(0, 10)}</td>
      <td className={tabStyles.actionsColCell}>
        <AdminRowActionsMenu label={t('adminSpace.donations.colActions')} items={menuItems} />
        <ConfirmDialog
          isOpen={confirmOpen}
          message={t('adminSpace.donations.deleteConfirm')}
          onConfirm={() => {
            setConfirmOpen(false);
            onDeleteDonation(item.id);
          }}
          onCancel={() => setConfirmOpen(false)}
        />
      </td>
    </tr>
  );
}
