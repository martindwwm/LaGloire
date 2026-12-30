import { PaymentMethodSelector } from './components/PaymentMethodSelector';
import { DonationAmountSelector } from './DonationAmountSelector';
import { DonationTypeSelector } from './DonationTypeSelector';
import pageStyles from './DonationPage.module.css';

export function DonationLeftColumn({
  register,
  setValue,
  errors,
  selectedType,
  selectedSacrificeSubtype,
  selectedFrequency,
  selectedCurrencyCode,
  selectedAmount,
  selectedPayment,
  activeCurrencyMeta,
  activePresets,
  onCurrencyChange,
}) {
  return (
    <div className={pageStyles.columnLeft}>
      <DonationTypeSelector
        register={register}
        setValue={setValue}
        selectedType={selectedType}
        selectedSacrificeSubtype={selectedSacrificeSubtype}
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

      <PaymentMethodSelector
        register={register}
        setValue={setValue}
        selectedPayment={selectedPayment}
      />
    </div>
  );
}
