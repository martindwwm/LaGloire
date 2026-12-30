import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pagination } from '../../components/common';
import { usePagination } from '../../hooks/usePagination';
import { DONATION_CURRENCIES } from '../../utils/constants';
import { downloadCsv } from '../../utils/exportCsv';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { AdminDonationRow } from './AdminDonationRow';
import { AdminSearchToolbar } from './AdminSearchToolbar';

const CURRENCY_OPTIONS = DONATION_CURRENCIES.map((c) => ({ value: c.code, label: c.code }));

export function AdminDonationsTab({
  donations = [],
  highlightedId = null,
  onUpdateStatus,
  onDeleteDonation,
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState('');
  const typeLabels = t('memberSpace.donations.types', { returnObjects: true }) || {};

  const filtered = donations.filter((d) => {
    const q = query.toLowerCase();
    const matchText =
      !q ||
      d.reference.toLowerCase().includes(q) ||
      d.donorName.toLowerCase().includes(q) ||
      d.donorEmail.toLowerCase().includes(q);
    return matchText && (!currencyFilter || d.currency === currencyFilter);
  });

  const pagination = usePagination(filtered, 8);

  const handleQueryChange = (val) => {
    setQuery(val);
    pagination.resetPage();
  };

  const handleCurrencyChange = (val) => {
    setCurrencyFilter(val);
    pagination.resetPage();
  };

  const handleExport = () => {
    downloadCsv(
      'dons-lagloire.csv',
      ['Référence', 'Donateur', 'Email', 'Type', 'Montant', 'Devise', 'Statut', 'Date'],
      filtered.map((d) => [d.reference, d.donorName, d.donorEmail, d.donationType, d.amount, d.currency, d.status, d.createdAt])
    );
  };

  return (
    <section className={tabStyles.panelCard}>
      <h2 className={tabStyles.panelTitle}>{t('adminSpace.donations.title')}</h2>
      <p className={tabStyles.panelSubtitle}>{t('adminSpace.donations.subtitle')}</p>

      <AdminSearchToolbar
        query={query}
        onQueryChange={handleQueryChange}
        filterValue={currencyFilter}
        onFilterChange={handleCurrencyChange}
        filterOptions={CURRENCY_OPTIONS}
        onExportCsv={handleExport}
      />

      <div className={tabStyles.tableWrapper}>
        <table className={tabStyles.table}>
          <thead>
            <tr>
              <th>{t('adminSpace.donations.colRef')}</th>
              <th>{t('adminSpace.donations.colDonor')}</th>
              <th>{t('adminSpace.donations.colType')}</th>
              <th>{t('adminSpace.donations.colAmount')}</th>
              <th>{t('adminSpace.donations.colStatus')}</th>
              <th>{t('adminSpace.donations.colDate')}</th>
              <th>{t('adminSpace.donations.colActions')}</th>
            </tr>
          </thead>
          <tbody>
            {pagination.pageItems.map((item) => (
              <AdminDonationRow
                key={item.id}
                item={item}
                isHighlighted={highlightedId === item.id}
                typeLabel={typeLabels[item.donationType] || item.donationType}
                onUpdateStatus={onUpdateStatus}
                onDeleteDonation={onDeleteDonation}
              />
            ))}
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
