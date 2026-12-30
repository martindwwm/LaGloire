import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { usePagination } from '../../hooks/usePagination';
import { DONATION_STATUSES } from '../../utils/constants';
import { cx } from '../../utils/cx';
import { MemberDonateForm } from './MemberDonateForm';
import { MemberDonationsHistoryPanel } from './MemberDonationsHistoryPanel';
import { MemberDonationsSummary } from './MemberDonationsSummary';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberSpaceTabs.module.css';

const CONFIRMED_STATUSES = new Set([DONATION_STATUSES.PAID, DONATION_STATUSES.VERIFIED]);
const PENDING_STATUSES = new Set([DONATION_STATUSES.REGISTERED, DONATION_STATUSES.PENDING_PAYMENT]);

export function MemberDonationsTab({
  user,
  donations = [],
  onReload,
  selectedCurrency,
  onSelectCurrency,
  activeView = 'history',
  onChangeView,
}) {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');

  const typeLabels = useMemo(
    () => t('memberSpace.donations.types', { returnObjects: true }) || {},
    [t]
  );
  const freqLabels = t('memberSpace.donations.frequencies', { returnObjects: true }) || {};
  const payLabels = t('memberSpace.donations.payments', { returnObjects: true }) || {};
  const statusLabels = t('memberSpace.donations.statuses', { returnObjects: true }) || {};

  const filteredDonations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return donations.filter((item) => {
      if (paymentFilter && item.paymentMethod !== paymentFilter) return false;
      if (statusFilter === 'confirmed' && !CONFIRMED_STATUSES.has(item.status)) return false;
      if (statusFilter === 'pending' && !PENDING_STATUSES.has(item.status)) return false;
      if (
        statusFilter === 'other' &&
        (CONFIRMED_STATUSES.has(item.status) || PENDING_STATUSES.has(item.status))
      ) {
        return false;
      }
      if (!q) return true;
      const typeLabel = String(typeLabels[item.donationType] || item.donationType || '').toLowerCase();
      return (
        String(item.reference || '').toLowerCase().includes(q) ||
        typeLabel.includes(q) ||
        String(item.prayerIntention || '').toLowerCase().includes(q)
      );
    });
  }, [donations, paymentFilter, search, statusFilter, typeLabels]);

  const pagination = usePagination(filteredDonations, 8);

  return (
    <div className={styles.splitStack}>
      <div className={styles.subTabBar} role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeView === 'history'}
          className={cx(styles.subTabBtn, activeView === 'history' && styles.subTabBtnActive)}
          onClick={() => onChangeView?.('history')}
        >
          <MemberSpaceIcon name="history" size={16} />
          <span>{t('memberSpace.donations.tabHistory')}</span>
          <span className={styles.subTabCount}>{donations.length}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeView === 'new'}
          className={cx(styles.subTabBtn, activeView === 'new' && styles.subTabBtnActive)}
          onClick={() => onChangeView?.('new')}
        >
          <MemberSpaceIcon name="plusCircle" size={16} />
          <span>{t('memberSpace.donations.tabNew')}</span>
        </button>
      </div>

      {activeView === 'new' ? (
        <MemberDonateForm
          user={user}
          onReload={onReload}
          selectedCurrency={selectedCurrency}
          onSelectCurrency={onSelectCurrency}
        />
      ) : (
        <>
          <MemberDonationsSummary
            donations={donations}
            selectedCurrency={selectedCurrency}
            onFilterStatus={(val) => {
              setStatusFilter(val);
              pagination.resetPage();
            }}
          />

          <MemberDonationsHistoryPanel
            user={user}
            donations={donations}
            filteredDonations={filteredDonations}
            pagination={pagination}
            search={search}
            statusFilter={statusFilter}
            paymentFilter={paymentFilter}
            onSearchChange={(val) => {
              setSearch(val);
              pagination.resetPage();
            }}
            onStatusFilterChange={(val) => {
              setStatusFilter(val);
              pagination.resetPage();
            }}
            onPaymentFilterChange={(val) => {
              setPaymentFilter(val);
              pagination.resetPage();
            }}
            onOpenNewDonation={() => onChangeView?.('new')}
            typeLabels={typeLabels}
            freqLabels={freqLabels}
            payLabels={payLabels}
            statusLabels={statusLabels}
          />
        </>
      )}
    </div>
  );
}
