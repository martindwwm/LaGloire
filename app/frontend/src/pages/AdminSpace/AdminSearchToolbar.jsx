import { useTranslation } from 'react-i18next';
import adminStyles from './AdminSpace.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

export function AdminSearchToolbar({
  query,
  onQueryChange,
  filterValue,
  onFilterChange,
  filterOptions,
  extraControls,
  onExportCsv,
}) {
  const { t } = useTranslation();

  return (
    <div className={adminStyles.toolbar}>
      <div className={adminStyles.searchBox}>
        <AdminSpaceIcon name="search" size={16} className={adminStyles.searchIcon} />
        <input
          type="search"
          className={adminStyles.searchInput}
          placeholder={t('adminSpace.searchPlaceholder')}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>

      {filterOptions && (
        <select
          className={adminStyles.filterSelect}
          value={filterValue}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="">{t('adminSpace.allFilter')}</option>
          {filterOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      )}

      {extraControls}

      {onExportCsv && (
        <button type="button" className={adminStyles.exportBtn} onClick={onExportCsv}>
          <AdminSpaceIcon name="download" size={15} />
          <span>{t('adminSpace.exportCsvBtn')}</span>
        </button>
      )}
    </div>
  );
}
