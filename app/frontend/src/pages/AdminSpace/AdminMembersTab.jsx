import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pagination } from '../../components/common';
import { usePagination } from '../../hooks/usePagination';
import { MEMBERSHIP_TIERS } from '../../utils/constants';
import { downloadCsv } from '../../utils/exportCsv';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { AdminMemberRow } from './AdminMemberRow';
import { AdminSearchToolbar } from './AdminSearchToolbar';
import adminStyles from './AdminSpace.module.css';

const ROLE_VALUES = Object.values(MEMBERSHIP_TIERS);

export function AdminMembersTab({
  members = [],
  currentAdminId,
  highlightedId = null,
  onUpdateMember,
  onDeleteMember,
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const roleNames = t('membershipModal.roleNames', { returnObjects: true }) || {};
  const roleOptions = ROLE_VALUES.map((r) => ({ value: r, label: roleNames[r] || r }));

  // Exclut le compte administrateur : l'admin ne gère ici que les comptes membres.
  const manageableMembers = members.filter((m) => !m.isAdmin && m.id !== currentAdminId);

  const filtered = manageableMembers.filter((m) => {
    const q = query.toLowerCase();
    const effectiveStatus = m.status === 'suspended' ? 'suspended' : 'active';
    const matchText = !q || m.fullName.toLowerCase().includes(q) || m.email.toLowerCase().includes(q);
    const matchRole = !roleFilter || m.role === roleFilter;
    const matchStatus = !statusFilter || effectiveStatus === statusFilter;
    return matchText && matchRole && matchStatus;
  });

  const pagination = usePagination(filtered, 10);

  const handleQueryChange = (val) => {
    setQuery(val);
    pagination.resetPage();
  };

  const handleRoleChange = (val) => {
    setRoleFilter(val);
    pagination.resetPage();
  };

  const handleStatusChange = (val) => {
    setStatusFilter(val);
    pagination.resetPage();
  };

  const handleExport = () => {
    downloadCsv(
      'membres-lagloire.csv',
      ['ID', 'Nom complet', 'Email', 'Engagement', 'Statut', 'Date inscription'],
      filtered.map((m) => [
        m.id,
        m.fullName,
        m.email,
        m.role,
        m.status === 'suspended' ? 'suspended' : 'active',
        m.createdAt,
      ])
    );
  };

  return (
    <section className={tabStyles.panelCard}>
      <h2 className={tabStyles.panelTitle}>{t('adminSpace.members.title')}</h2>
      <p className={tabStyles.panelSubtitle}>{t('adminSpace.members.subtitle')}</p>

      <AdminSearchToolbar
        query={query}
        onQueryChange={handleQueryChange}
        filterValue={roleFilter}
        onFilterChange={handleRoleChange}
        filterOptions={roleOptions}
        extraControls={
          <select
            className={adminStyles.filterSelect}
            aria-label={t('adminSpace.members.colAccess')}
            value={statusFilter}
            onChange={(e) => handleStatusChange(e.target.value)}
          >
            <option value="">{t('adminSpace.members.allStatuses')}</option>
            <option value="active">{t('adminSpace.members.statusActive')}</option>
            <option value="suspended">{t('adminSpace.members.statusSuspended')}</option>
          </select>
        }
        onExportCsv={handleExport}
      />

      <div className={tabStyles.tableWrapper}>
        <table className={tabStyles.table}>
          <thead>
            <tr>
              <th>{t('adminSpace.members.colName')}</th>
              <th>{t('adminSpace.members.colEmail')}</th>
              <th>{t('adminSpace.members.colRole')}</th>
              <th>{t('adminSpace.members.colAccess')}</th>
              <th>{t('adminSpace.members.colDate')}</th>
              <th>{t('adminSpace.members.colActions')}</th>
            </tr>
          </thead>
          <tbody>
            {pagination.pageItems.length === 0 ? (
              <tr>
                <td colSpan={6}>{t('adminSpace.members.noResults')}</td>
              </tr>
            ) : (
              pagination.pageItems.map((m) => (
                <AdminMemberRow
                  key={m.id}
                  member={m}
                  isHighlighted={highlightedId === m.id}
                  roleNames={roleNames}
                  onUpdateMember={onUpdateMember}
                  onDeleteMember={onDeleteMember}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        totalItems={pagination.totalItems}
        startItem={pagination.startItem}
        endItem={pagination.endItem}
        onPageChange={pagination.setPage}
      />
    </section>
  );
}
