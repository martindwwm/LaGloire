import { useTranslation } from 'react-i18next';
import {
  DONATION_CURRENCIES,
  DONATION_FREQUENCIES,
} from '../../utils/constants';
import { cx } from '../../utils/cx';
import styles from './DonationLeftColumn.module.css';

export function DonationAmountSelector({
  register,
  setValue,
  errors,
  selectedFrequency,
  selectedCurrencyCode,
  selectedAmount,
  activeCurrencyMeta,
  activePresets,
  onCurrencyChange,
}) {
  const { t } = useTranslation();

  return (
    <div className={styles.sectionBlock}>
      <div className={styles.sectionHeaderRow}>
        <span className={styles.sectionLabel}>
          {t('donationPage.step2Title')}
        </span>
        <select
          aria-label={t('donationPage.currencyAria')}
          className={styles.currencySelect}
          value={selectedCurrencyCode}
          onChange={onCurrencyChange}
        >
          {DONATION_CURRENCIES.map((curr) => (
            <option key={curr.code} value={curr.code}>
              {t(`donationPage.currencies.${curr.code}`)}
            </option>
          ))}
        </select>
      </div>

      <input type="hidden" {...register('frequency')} />
      <input type="hidden" {...register('currency')} />
      <div className={styles.frequencyRow} role="radiogroup">
        {DONATION_FREQUENCIES.map((freq) => {
          const isSelected = selectedFrequency === freq.value;
          return (
            <button
              key={freq.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={cx(
                styles.frequencyBtn,
                isSelected && styles.frequencyBtnActive
              )}
              onClick={() =>
                setValue('frequency', freq.value, { shouldValidate: true })
              }
            >
              {t(`donationPage.frequencies.${freq.value}`)}
            </button>
          );
        })}
      </div>

      <div className={styles.amountRow}>
        {activePresets.map((preset) => (
          <button
            key={preset}
            type="button"
            className={cx(
              styles.presetBtn,
              Number(selectedAmount) === preset && styles.presetBtnActive
            )}
            onClick={() =>
              setValue('amount', preset, { shouldValidate: true })
            }
          >
            {preset.toLocaleString('fr-FR')} {activeCurrencyMeta.symbol}
          </button>
        ))}
        <div className={styles.amountInputWrapper}>
          <input
            type="number"
            min={1}
            step="1"
            placeholder={t('donationPage.otherAmountPlaceholder')}
            aria-invalid={Boolean(errors.amount)}
            className={cx(
              styles.inputAmount,
              errors.amount && styles.inputError
            )}
            {...register('amount', {
              required: t('donationPage.amountRequired'),
              valueAsNumber: true,
              min: {
                value: 1,
                message: `${t('donationPage.amountMinPrefix')} ${activeCurrencyMeta.symbol}.`,
              },
              max: {
                value: 100000000,
                message: t('donationPage.amountMax'),
              },
            })}
          />
          <span className={styles.currencySuffix}>
            {activeCurrencyMeta.symbol}
          </span>
        </div>
      </div>
      {errors.amount && (
        <span className={styles.errorText} role="alert">
          {errors.amount.message}
        </span>
      )}
    </div>
  );
}
