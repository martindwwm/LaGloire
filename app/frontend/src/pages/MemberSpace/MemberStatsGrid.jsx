import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import { getCurrencyMeta, UNIVERSAL_CURRENCY_SYMBOL } from './useMemberDonate';
import styles from './MemberCard.module.css';

export function MemberStatsGrid({ stats, newsletterSubscribed, selectedCurrency, onSelectTab }) {
  const { t } = useTranslation();
  const currencyMeta = getCurrencyMeta(selectedCurrency);
  const currencySymbol = currencyMeta ? currencyMeta.symbol : UNIVERSAL_CURRENCY_SYMBOL;

  const cards = [
    {
      icon: 'wallet',
      label: t('memberSpace.stats.totalDonated'),
      value: `${Number(stats?.totalDonated || 0).toLocaleString()} ${currencySymbol}`,
      hint: t('memberSpace.stats.totalHint'),
      tab: 'donations',
      options: { view: 'history' },
    },
    {
      icon: 'gift',
      label: t('memberSpace.stats.donationCount'),
      value: stats?.donationCount || 0,
      hint: t('memberSpace.stats.countHint'),
      tab: 'donations',
      options: { view: 'new' },
    },
    {
      icon: 'prayers',
      label: t('memberSpace.stats.prayerCount'),
      value: stats?.prayerCount || 0,
      hint: t('memberSpace.stats.prayerHint'),
      tab: 'prayers',
    },
    {
      icon: 'mail',
      label: t('memberSpace.stats.newsletterStatus'),
      value: newsletterSubscribed ? t('memberSpace.stats.subscribed') : t('memberSpace.stats.notSubscribed'),
      hint: t('memberSpace.stats.newsletterHint'),
      isStatus: true,
      tab: 'profile',
    },
  ];

  return (
    <div className={styles.statsGrid}>
      {cards.map((c, idx) => (
        <motion.button
          key={idx}
          type="button"
          className={styles.statBox}
          whileHover={{ y: -3 }}
          onClick={() => onSelectTab?.(c.tab, c.options)}
        >
          <div className={styles.statHeader}>
            <span className={styles.statIconWrap}>
              <MemberSpaceIcon name={c.icon} size={18} />
            </span>
            <span className={styles.statArrow}>
              <MemberSpaceIcon name="arrowRight" size={15} />
            </span>
          </div>
          <div>
            <strong className={c.isStatus ? styles.statStatus : styles.statNumber}>
              {c.value}
            </strong>
            <span className={styles.statLabel}>{c.label}</span>
            <span className={styles.statHint}>{c.hint}</span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
