import { Reveal } from '../../components/common';
import { DEFAULT_DONATION_TYPE } from '../../utils/constants';
import { DonationHeader } from './components/DonationHeader';
import { DonationSummaryBar } from './components/DonationSummaryBar';
import { DonationLeftColumn } from './DonationLeftColumn';
import { DonationRightColumn } from './DonationRightColumn';
import { DonationSuccessView } from './DonationSuccessView';
import { DonationTrustBanner } from './DonationTrustBanner';
import { useDonationForm } from './useDonationForm';
import styles from './DonationPage.module.css';

export function DonationPage({
  defaultDonationType = DEFAULT_DONATION_TYPE,
  onBackHome,
}) {
  const form = useDonationForm(defaultDonationType);
  const { receipt, register, setValue, errors } = form;

  return (
    <section className={styles.pageSection}>
      <div className={styles.container}>
        <DonationHeader onBackHome={onBackHome} />

        <Reveal variant="up" delay={80} className={styles.formCard}>
          {receipt ? (
            <DonationSuccessView
              receipt={receipt}
              onBackHome={onBackHome}
              onNewDonation={form.handleNewDonation}
            />
          ) : (
            <form onSubmit={form.submitHandler} noValidate>
              <div className={styles.mainColumns}>
                <DonationLeftColumn
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  selectedType={form.selectedType}
                  selectedSacrificeSubtype={form.selectedSacrificeSubtype}
                  selectedFrequency={form.selectedFrequency}
                  selectedCurrencyCode={form.selectedCurrencyCode}
                  selectedAmount={form.selectedAmount}
                  selectedPayment={form.selectedPayment}
                  activeCurrencyMeta={form.activeCurrencyMeta}
                  activePresets={form.activePresets}
                  onCurrencyChange={form.handleCurrencyChange}
                />
                <DonationRightColumn
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  wantsTaxReceipt={form.wantsTaxReceipt}
                  isAnonymous={form.isAnonymous}
                />
              </div>

              <DonationSummaryBar
                selectedAmount={form.selectedAmount}
                activeCurrencyMeta={form.activeCurrencyMeta}
                activeTypeLabel={form.activeTypeLabel}
                selectedFrequency={form.selectedFrequency}
                selectedPayment={form.selectedPayment}
                chargeQuote={form.chargeQuote}
                isQuoteLoading={form.isQuoteLoading}
                isSubmitting={form.isSubmitting || form.isVerifyingCheckout}
              />
            </form>
          )}
        </Reveal>

        <DonationTrustBanner />
      </div>
    </section>
  );
}
