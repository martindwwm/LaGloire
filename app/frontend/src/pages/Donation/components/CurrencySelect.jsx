import { useTranslation } from 'react-i18next';
import { DONATION_CURRENCIES } from '../../../utils/constants';
import styles from '../DonationLeftColumn.module.css';

export function CurrencySelect({ value, onChange }) {
  const { t } = useTranslation();

  return (
    <select
      aria-label={t('donationPage.currencyAria')}
      className={styles.currencySelect}
      value={value}
      onChange={onChange}
    >
      {DONATION_CURRENCIES.map((curr) => (
        <option key={curr.code} value={curr.code}>
          {t(`donationPage.currencies.${curr.code}`)}
        </option>
      ))}
    </select>
  );
}
