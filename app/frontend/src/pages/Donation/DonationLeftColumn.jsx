import { useTranslation } from 'react-i18next';
import { DONATION_PAYMENT_METHODS } from '../../utils/constants';
import { cx } from '../../utils/cx';
import { DonationAmountSelector } from './DonationAmountSelector';
import { DonationTypeSelector } from './DonationTypeSelector';
import styles from './DonationLeftColumn.module.css';
import pageStyles from './DonationPage.module.css';

export function DonationLeftColumn({
  register,
  setValue,
  errors,
  selectedType,
  selectedFrequency,
  selectedCurrencyCode,
  selectedAmount,
  selectedPayment,
  activeCurrencyMeta,
  activePresets,
  onCurrencyChange,
}) {
  const { t } = useTranslation();

  return (
    <div className={pageStyles.columnLeft}>
      <DonationTypeSelector
        register={register}
        setValue={setValue}
        selectedType={selectedType}
      />

      <DonationAmountSelector
        register={register}
        setValue={setValue}
        errors={errors}
        selectedFrequency={selectedFrequency}
        selectedCurrencyCode={selectedCurrencyCode}
        selectedAmount={selectedAmount}
        activeCurrencyMeta={activeCurrencyMeta}
        activePresets={activePresets}
        onCurrencyChange={onCurrencyChange}
      />

      <div className={styles.sectionBlock}>
        <span className={styles.sectionLabel}>
          {t('donationPage.step3Title')}
        </span>
        <input type="hidden" {...register('paymentMethod')} />
        <div className={styles.paymentRow} role="radiogroup">
          {DONATION_PAYMENT_METHODS.map((method) => (
            <button
              key={method.value}
              type="button"
              role="radio"
              aria-checked={selectedPayment === method.value}
              className={cx(
                styles.paymentBtn,
                selectedPayment === method.value && styles.paymentBtnActive
              )}
              onClick={() =>
                setValue('paymentMethod', method.value, {
                  shouldValidate: true,
                })
              }
            >
              {t(`donationPage.payments.${method.value}`)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
