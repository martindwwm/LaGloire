import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import styles from './MemberSpaceTabs.module.css';

export function MemberDonateAmountField({
  amount,
  presets,
  currencySymbol,
  updateField,
}) {
  const { t } = useTranslation();

  return (
    <div className={styles.fieldGroupFull}>
      <span>{t('memberSpace.donations.amountLabel')}</span>
      <div className={styles.amountPresetRow}>
        {presets.map((amt) => (
          <button
            key={amt}
            type="button"
            className={cx(styles.presetChip, Number(amount) === amt && styles.presetChipActive)}
            onClick={() => updateField('amount', amt)}
          >
            {amt.toLocaleString()} {currencySymbol}
          </button>
        ))}
        <div className={styles.amountInputWrap}>
          <input
            type="number"
            min="1"
            className={styles.amountInputInner}
            value={amount}
            onChange={(e) => updateField('amount', e.target.value)}
            placeholder={t('memberSpace.donations.customAmountPlaceholder')}
            required
          />
          <span className={styles.amountCurrencyBadge}>{currencySymbol}</span>
        </div>
      </div>
    </div>
  );
}
