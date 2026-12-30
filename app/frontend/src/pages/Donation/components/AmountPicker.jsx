import { useTranslation } from 'react-i18next';
import { cx } from '../../../utils/cx';
import {
  AMOUNT_MAX,
  AMOUNT_MIN,
  formatAmount,
  VALIDATE,
} from '../donationHelpers';
import styles from '../DonationLeftColumn.module.css';

export function AmountPicker({
  register,
  setValue,
  errors,
  selectedAmount,
  activePresets,
  currencySymbol,
}) {
  const { t } = useTranslation();

  return (
    <>
      <div className={styles.amountRow}>
        {activePresets.map((preset) => (
          <button
            key={preset}
            type="button"
            className={cx(
              styles.presetBtn,
              Number(selectedAmount) === preset && styles.presetBtnActive
            )}
            onClick={() => setValue('amount', preset, VALIDATE)}
          >
            {formatAmount(preset, currencySymbol)}
          </button>
        ))}
        <div className={styles.amountInputWrapper}>
          <input
            type="number"
            min={AMOUNT_MIN}
            step="1"
            placeholder={t('donationPage.otherAmountPlaceholder')}
            aria-invalid={Boolean(errors.amount)}
            className={cx(styles.inputAmount, errors.amount && styles.inputError)}
            {...register('amount', {
              required: t('donationPage.amountRequired'),
              valueAsNumber: true,
              min: {
                value: AMOUNT_MIN,
                message: `${t('donationPage.amountMinPrefix')} ${currencySymbol}.`,
              },
              max: { value: AMOUNT_MAX, message: t('donationPage.amountMax') },
            })}
          />
          <span className={styles.currencySuffix}>{currencySymbol}</span>
        </div>
      </div>
      {errors.amount && (
        <span className={styles.errorText} role="alert">
          {errors.amount.message}
        </span>
      )}
    </>
  );
}
