import { useTranslation } from 'react-i18next';
import { AmountPicker } from './components/AmountPicker';
import { CurrencySelect } from './components/CurrencySelect';
import { FrequencyToggle } from './components/FrequencyToggle';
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
        <CurrencySelect
          value={selectedCurrencyCode}
          onChange={onCurrencyChange}
        />
      </div>

      <input type="hidden" {...register('frequency')} />
      <input type="hidden" {...register('currency')} />
      <FrequencyToggle
        selectedFrequency={selectedFrequency}
        setValue={setValue}
      />

      <AmountPicker
        register={register}
        setValue={setValue}
        errors={errors}
        selectedAmount={selectedAmount}
        activePresets={activePresets}
        currencySymbol={activeCurrencyMeta.symbol}
      />
    </div>
  );
}
