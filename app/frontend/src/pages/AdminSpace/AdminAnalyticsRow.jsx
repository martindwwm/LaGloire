import { useTranslation } from 'react-i18next';
import { DONATION_CURRENCIES, MEMBERSHIP_TIERS } from '../../utils/constants';
import { getCurrencyMeta } from '../MemberSpace/useMemberDonate';
import styles from './AdminOverview.module.css';

const DEFAULT_CURRENCIES = ['EUR', 'USD', 'XAF', 'XOF'];
const ALL_ROLES = Object.values(MEMBERSHIP_TIERS);

export function AdminAnalyticsRow({ data, onSelectTab }) {
  const { t } = useTranslation();
  const donations = data?.donations || [];
  const members = data?.members || [];
  const roleNames = t('membershipModal.roleNames', { returnObjects: true }) || {};
  const totalsMap = data?.stats?.totalsByCurrency || {};

  const activeCodes = Object.keys(totalsMap).length > 0 ? Object.keys(totalsMap) : DEFAULT_CURRENCIES;
  const currencyRows = activeCodes.map((code) => ({
    code,
    total: Number(totalsMap[code] || 0),
    count: donations.filter((d) => d.currency === code).length,
    symbol: getCurrencyMeta(code)?.symbol || DONATION_CURRENCIES.find((c) => c.code === code)?.symbol || code,
  }));

  const totalMembers = Math.max(1, members.length);
  const roleRows = ALL_ROLES.map((role) => {
    const count = members.filter((m) => m.role === role).length;
    return {
      role,
      label: roleNames[role] || role,
      count,
      pct: members.length > 0 ? Math.round((count / totalMembers) * 100) : 0,
    };
  });

  return (
    <div className={styles.analyticsGrid}>
      <div className={styles.analyticsCol}>
        <div className={styles.colHeader}>
          <div>
            <h3 className={styles.colTitle}>{t('adminSpace.overview.currenciesTitle')}</h3>
            <p className={styles.colSub}>{t('adminSpace.overview.currenciesSub')}</p>
          </div>
        </div>
        <div className={styles.currencyChipsGrid}>
          {currencyRows.map((row) => (
            <button
              key={row.code}
              type="button"
              className={styles.currencyTile}
              onClick={() => onSelectTab('donations')}
            >
              <div className={styles.currencyTileTop}>
                <span className={styles.currencyBadge}>{row.code}</span>
                <span className={styles.currencyCount}>
                  {t('adminSpace.overview.donationsUnit', { count: row.count })}
                </span>
              </div>
              <strong className={styles.currencyTotal}>
                {row.total.toLocaleString()} {row.symbol}
              </strong>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.analyticsCol}>
        <div className={styles.colHeader}>
          <div>
            <h3 className={styles.colTitle}>{t('adminSpace.overview.rolesTitle')}</h3>
            <p className={styles.colSub}>{t('adminSpace.overview.rolesSub')}</p>
          </div>
        </div>
        <div className={styles.barList}>
          {roleRows.map((row) => (
            <div key={row.role} className={styles.barItem}>
              <div className={styles.barMeta}>
                <strong>{row.label}</strong>
                <span>
                  {row.count} · <strong className={styles.pctGold}>{row.pct}%</strong>
                </span>
              </div>
              <div className={styles.barTrack}>
                <div
                  className={styles.barFillGold}
                  style={{ width: `${row.count > 0 ? Math.max(12, row.pct) : 4}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
