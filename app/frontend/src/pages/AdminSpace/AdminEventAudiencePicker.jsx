import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MEMBERSHIP_TIERS } from '../../utils/constants';
import { cx } from '../../utils/cx';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import adminStyles from './AdminSpace.module.css';

const ROLE_VALUES = Object.values(MEMBERSHIP_TIERS);

/**
 * Sélecteur d'audience modulaire pour les événements :
 * - Tous les membres actifs
 * - Ciblage par statut / engagement (Bénévole, Adhérent, Membre d'honneur)
 * - Sélection individuelle avec recherche, filtre par engagement et tri alphabétique
 */
export function AdminEventAudiencePicker({
  members = [],
  audienceMode,
  onChangeMode,
  selectedRoles,
  onToggleRole,
  selectedMemberIds,
  onToggleMember,
  onSelectAllVisible,
}) {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const roleNames = t('membershipModal.roleNames', { returnObjects: true }) || {};

  const activeMembers = useMemo(
    () => members.filter((m) => m.status !== 'suspended' && !m.isAdmin),
    [members]
  );

  const visibleMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeMembers
      .filter((m) => {
        const matchText =
          !q || m.fullName.toLowerCase().includes(q) || m.email.toLowerCase().includes(q);
        const matchRole = !roleFilter || m.role === roleFilter;
        return matchText && matchRole;
      })
      .sort((a, b) =>
        sortAsc
          ? a.fullName.localeCompare(b.fullName, 'fr', { sensitivity: 'base' })
          : b.fullName.localeCompare(a.fullName, 'fr', { sensitivity: 'base' })
      );
  }, [activeMembers, search, roleFilter, sortAsc]);

  const modes = [
    { id: 'all', label: t('adminSpace.events.audienceAll') },
    { id: 'roles', label: t('adminSpace.events.audienceRoles') },
    { id: 'members', label: t('adminSpace.events.audienceMembers') },
  ];

  return (
    <div className={tabStyles.fieldGroupFull}>
      <span>{t('adminSpace.events.audienceLabel')}</span>

      <div className={adminStyles.audienceModeRow} role="radiogroup">
        {modes.map((mode) => (
          <button
            key={mode.id}
            type="button"
            role="radio"
            aria-checked={audienceMode === mode.id}
            className={cx(
              adminStyles.audienceChip,
              audienceMode === mode.id && adminStyles.audienceChipActive
            )}
            onClick={() => onChangeMode(mode.id)}
          >
            {mode.label}
          </button>
        ))}
      </div>

      {audienceMode === 'roles' && (
        <div className={adminStyles.audienceBox}>
          <div className={adminStyles.audienceModeRow}>
            {ROLE_VALUES.map((role) => {
              const checked = selectedRoles.includes(role);
              const count = activeMembers.filter((m) => m.role === role).length;
              return (
                <button
                  key={role}
                  type="button"
                  className={cx(
                    adminStyles.audienceChip,
                    checked && adminStyles.audienceChipActive
                  )}
                  onClick={() => onToggleRole(role)}
                >
                  {roleNames[role] || role} ({count})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {audienceMode === 'members' && (
        <div className={adminStyles.audienceBox}>
          <div className={adminStyles.audienceFilters}>
            <input
              type="search"
              className={adminStyles.searchInput}
              style={{ paddingLeft: '0.85rem' }}
              placeholder={t('adminSpace.events.searchMembersPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className={adminStyles.filterSelect}
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="">{t('adminSpace.allFilter')}</option>
              {ROLE_VALUES.map((r) => (
                <option key={r} value={r}>
                  {roleNames[r] || r}
                </option>
              ))}
            </select>
            <button
              type="button"
              className={adminStyles.actionBtn}
              onClick={() => setSortAsc((v) => !v)}
            >
              {sortAsc ? 'A → Z' : 'Z → A'}
            </button>
            <button
              type="button"
              className={adminStyles.actionBtn}
              onClick={() => onSelectAllVisible(visibleMembers.map((m) => m.id))}
            >
              {t('adminSpace.events.selectAllVisible')}
            </button>
          </div>

          <div className={adminStyles.memberChecklist}>
            {visibleMembers.length === 0 ? (
              <span className={tabStyles.messageDate}>{t('adminSpace.members.noResults')}</span>
            ) : (
              visibleMembers.map((m) => (
                <label key={m.id} className={adminStyles.memberCheckItem}>
                  <input
                    type="checkbox"
                    checked={selectedMemberIds.includes(m.id)}
                    onChange={() => onToggleMember(m.id)}
                  />
                  <span className={adminStyles.memberCheckName}>{m.fullName}</span>
                  <span className={adminStyles.badgeMember}>{roleNames[m.role] || m.role}</span>
                </label>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
