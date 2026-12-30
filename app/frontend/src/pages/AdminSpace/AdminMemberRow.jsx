import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '../../components/common';
import { MEMBERSHIP_TIERS } from '../../utils/constants';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import adminStyles from './AdminSpace.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

const ROLE_VALUES = Object.values(MEMBERSHIP_TIERS);

const MEMBER_STATUSES = [
  { value: 'active', labelKey: 'adminSpace.members.statusActive' },
  { value: 'suspended', labelKey: 'adminSpace.members.statusSuspended' },
];

export function AdminMemberRow({
  member,
  isHighlighted = false,
  roleNames,
  onUpdateMember,
  onDeleteMember,
}) {
  const { t } = useTranslation();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const currentStatus = member.status === 'suspended' ? 'suspended' : 'active';
  const isSuspended = currentStatus === 'suspended';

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
        <strong>{member.fullName}</strong>
      </td>
      <td>{member.email}</td>
      <td>
        <select
          className={adminStyles.inlineSelect}
          aria-label={t('adminSpace.members.colRole')}
          value={member.role}
          onChange={(e) =>
            onUpdateMember(member.id, { role: e.target.value }, t('adminSpace.members.roleUpdated'))
          }
        >
          {ROLE_VALUES.map((r) => (
            <option key={r} value={r}>{roleNames[r] || r}</option>
          ))}
        </select>
      </td>
      <td>
        <span className={isSuspended ? adminStyles.badgeSuspended : adminStyles.badgeMember}>
          {isSuspended ? t('adminSpace.members.statusSuspended') : t('adminSpace.members.statusActive')}
        </span>
      </td>
      <td>{String(member.createdAt || '').slice(0, 10)}</td>
      <td>
        <div className={adminStyles.actionsCell}>
          <select
            className={adminStyles.inlineSelect}
            aria-label={t('adminSpace.members.colAccess')}
            value={currentStatus}
            onChange={(e) =>
              onUpdateMember(member.id, { status: e.target.value }, t('adminSpace.members.statusUpdated'))
            }
          >
            {MEMBER_STATUSES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {t(opt.labelKey)}
              </option>
            ))}
          </select>

          <button
            type="button"
            className={adminStyles.dangerIconBtn}
            aria-label={t('adminSpace.members.deleteConfirm')}
            onClick={() => setConfirmOpen(true)}
          >
            <AdminSpaceIcon name="trash" size={14} />
          </button>
        </div>
        <ConfirmDialog
          isOpen={confirmOpen}
          message={t('adminSpace.members.deleteConfirm')}
          onConfirm={() => {
            setConfirmOpen(false);
            onDeleteMember(member.id);
          }}
          onCancel={() => setConfirmOpen(false)}
        />
      </td>
    </tr>
  );
}
