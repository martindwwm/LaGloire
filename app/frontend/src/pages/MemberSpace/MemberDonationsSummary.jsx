import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { DONATION_STATUSES } from '../../utils/constants';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import { getCurrencyMeta, UNIVERSAL_CURRENCY_SYMBOL } from './useMemberDonate';
import styles from './MemberSpaceTabs.module.css';

const CONFIRMED_STATUSES = new Set([DONATION_STATUSES.PAID, DONATION_STATUSES.VERIFIED]);
const PENDING_STATUSES = new Set([DONATION_STATUSES.REGISTERED, DONATION_STATUSES.PENDING_PAYMENT]);

export function MemberDonationsSummary({ donations = [], selectedCurrency = '', onFilterStatus }) {
  const { t } = useTranslation();

  const summary = useMemo(() => {
    let totalAmount = 0;
    let confirmedCount = 0;
    let pendingCount = 0;

    for (const d of donations) {
      totalAmount += Number(d.amount || 0);
      if (CONFIRMED_STATUSES.has(d.status)) confirmedCount += 1;
      else if (PENDING_STATUSES.has(d.status)) pendingCount += 1;
    }

    const currencyMeta = getCurrencyMeta(selectedCurrency || donations[0]?.currency);
    const currencySymbol = currencyMeta ? currencyMeta.symbol : UNIVERSAL_CURRENCY_SYMBOL;

    const latest = donations[0] || null;
    const latestMeta = latest ? getCurrencyMeta(latest.currency) : null;
    const latestAmount = latest
      ? `${Number(latest.amount).toLocaleString()} ${latestMeta ? latestMeta.symbol : latest.currency}`
      : t('memberSpace.donations.summaryNone');
    const latestDate = latest ? String(latest.createdAt || '').slice(0, 10) : '—';

    return {
      totalDisplay: `${Math.round(totalAmount * 100) / 100 === totalAmount ? totalAmount.toLocaleString() : Number(totalAmount.toFixed(2)).toLocaleString()} ${currencySymbol}`,
      totalCount: donations.length,
      confirmedCount,
      pendingCount,
      latestAmount,
      latestDate,
    };
  }, [donations, selectedCurrency, t]);

  const cards = [
    {
      key: 'total',
      icon: 'wallet',
      value: summary.totalDisplay,
      label: t('memberSpace.donations.summaryTotal'),
      hint: t('memberSpace.donations.filterAllStatuses'),
      filter: '',
    },
    {
      key: 'count',
      icon: 'gift',
      value: summary.totalCount,
      label: t('memberSpace.donations.summaryCount'),
      hint:
        summary.pendingCount > 0
          ? `${summary.pendingCount} ${t('memberSpace.donations.summaryPending').toLowerCase()}`
          : t('memberSpace.donations.filterAllStatuses'),
      filter: '',
    },
    {
      key: 'confirmed',
      icon: 'verified',
      value: summary.confirmedCount,
      label: t('memberSpace.donations.summaryConfirmed'),
      hint:
        summary.pendingCount > 0
          ? `${summary.pendingCount} ${t('memberSpace.donations.summaryPending').toLowerCase()}`
          : '✓',
      filter: 'confirmed',
    },
    {
      key: 'latest',
      icon: 'calendar',
      value: summary.latestAmount,
      label: t('memberSpace.donations.summaryLast'),
      hint: summary.latestDate,
      filter: null,
    },
  ];

  return (
    <div className={styles.donationSummaryGrid}>
      {cards.map((card) => (
        <motion.button
          key={card.key}
          type="button"
          className={styles.donationKpiCard}
          whileHover={{ y: -3 }}
          onClick={() => card.filter !== null && onFilterStatus?.(card.filter)}
        >
          <div className={styles.donationKpiHead}>
            <span className={styles.donationKpiIcon}>
              <MemberSpaceIcon name={card.icon} size={18} />
            </span>
            {card.filter !== null && (
              <span className={styles.donationKpiArrow}>
                <MemberSpaceIcon name="arrowRight" size={15} />
              </span>
            )}
          </div>
          <div className={styles.donationKpiBody}>
            <strong className={styles.donationKpiValue}>{card.value}</strong>
            <span className={styles.donationKpiLabel}>{card.label}</span>
            <span className={styles.donationKpiSub}>{card.hint}</span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
