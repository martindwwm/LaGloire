import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../../components/layout/Navbar/LanguageSwitcher';
import { DONATION_CURRENCIES } from '../../utils/constants';
import { MemberNotificationsBell } from './MemberNotificationsBell';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberSpacePage.module.css';

export function MemberSpaceHeader({
  fullName,
  activeTab,
  notifications,
  selectedCurrency,
  onSelectCurrency,
  onSelectTab,
  onSelectNotification,
  onOpenMobileMenu,
}) {
  const { t } = useTranslation();

  return (
    <header className={styles.topbar}>
      <div className={styles.topbarLeft}>
        <button
          type="button"
          className={styles.mobileMenuBtn}
          onClick={onOpenMobileMenu}
          aria-label={t('nav.openMenu')}
        >
          <MemberSpaceIcon name="menu" size={20} />
        </button>
        <div>
          <span className={styles.eyebrow}>{t(`memberSpace.tabs.${activeTab}`)}</span>
          <h1 className={styles.title}>
            {t('memberSpace.title')} <span>{fullName}</span>
          </h1>
        </div>
      </div>

      <div className={styles.topbarRight}>
        <select
          className={styles.topCurrencySelect}
          value={selectedCurrency || ''}
          aria-label={t('memberSpace.donations.currencyLabel')}
          onChange={(e) => onSelectCurrency?.(e.target.value)}
        >
          <option value="">{t('memberSpace.topCurrencyPlaceholder')}</option>
          {DONATION_CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code} ({c.symbol})
            </option>
          ))}
        </select>

        <LanguageSwitcher />
        <MemberNotificationsBell
          notifications={notifications}
          onSelectTab={onSelectTab}
          onSelectNotification={onSelectNotification}
        />

        <div className={styles.onlineBadge}>
          {t('memberSpace.card.statusActive')}
        </div>
      </div>
    </header>
  );
}
