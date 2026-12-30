import { useTranslation } from 'react-i18next';
import { Button, Pagination } from '../../components/common';
import { DONATION_PAYMENT_METHODS } from '../../utils/constants';
import { MemberDonationRow } from './MemberDonationRow';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberSpaceTabs.module.css';

/** Panneau d'historique filtrable et paginé des dons du membre. */
export function MemberDonationsHistoryPanel({
  user,
  donations,
  filteredDonations,
  pagination,
  search,
  statusFilter,
  paymentFilter,
  onSearchChange,
  onStatusFilterChange,
  onPaymentFilterChange,
  onOpenNewDonation,
  typeLabels,
  freqLabels,
  payLabels,
  statusLabels,
}) {
  const { t } = useTranslation();

  return (
    <section className={styles.panelCard}>
      <div className={styles.panelHeader}>
        <div className={styles.panelHeaderText}>
          <h2 className={styles.panelTitle}>{t('memberSpace.donations.title')}</h2>
          <p className={styles.panelSubtitle}>{t('memberSpace.donations.subtitle')}</p>
        </div>
        <Button type="button" variant="primary" onClick={onOpenNewDonation}>
          <MemberSpaceIcon name="plusCircle" size={15} />
          <span>{t('memberSpace.donations.tabNew')}</span>
        </Button>
      </div>

      {donations.length > 0 && (
        <div className={styles.filterToolbar}>
          <div className={styles.searchInputWrap}>
            <MemberSpaceIcon name="search" size={15} />
            <input
              type="search"
              className={styles.searchInput}
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t('memberSpace.donations.searchPlaceholder')}
            />
          </div>

          <select
            className={styles.filterSelect}
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            aria-label={t('memberSpace.donations.colStatus')}
          >
            <option value="">{t('memberSpace.donations.filterAllStatuses')}</option>
            <option value="confirmed">{t('memberSpace.donations.filterStatusConfirmed')}</option>
            <option value="pending">{t('memberSpace.donations.filterStatusPending')}</option>
            <option value="other">{t('memberSpace.donations.filterStatusOther')}</option>
          </select>

          <select
            className={styles.filterSelect}
            value={paymentFilter}
            onChange={(e) => onPaymentFilterChange(e.target.value)}
            aria-label={t('memberSpace.donations.colPayment')}
          >
            <option value="">{t('memberSpace.donations.filterAllPayments')}</option>
            {DONATION_PAYMENT_METHODS.map((m) => (
              <option key={m.value} value={m.value}>
                {payLabels[m.value] || m.value}
              </option>
            ))}
          </select>
        </div>
      )}

      {donations.length === 0 ? (
        <div className={styles.emptyState}>
          <p>{t('memberSpace.donations.empty')}</p>
          <Button type="button" variant="primary" onClick={onOpenNewDonation}>
            {t('memberSpace.donations.newDonationCta')}
          </Button>
        </div>
      ) : filteredDonations.length === 0 ? (
        <div className={styles.emptyState}>
          <p>{t('memberSpace.donations.emptyFiltered')}</p>
        </div>
      ) : (
        <>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{t('memberSpace.donations.colRef')}</th>
                  <th>{t('memberSpace.donations.colType')}</th>
                  <th>{t('memberSpace.donations.colAmount')}</th>
                  <th>{t('memberSpace.donations.colPayment')}</th>
                  <th>{t('memberSpace.donations.colStatus')}</th>
                  <th>{t('memberSpace.donations.colDate')}</th>
                  <th>{t('memberSpace.donations.colReceipt')}</th>
                </tr>
              </thead>
              <tbody>
                {pagination.pageItems.map((item) => (
                  <MemberDonationRow
                    key={item.id}
                    item={item}
                    user={user}
                    typeLabels={typeLabels}
                    freqLabels={freqLabels}
                    payLabels={payLabels}
                    statusLabels={statusLabels}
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
        </>
      )}
    </section>
  );
}
