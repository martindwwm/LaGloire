import { useTranslation } from 'react-i18next';
import { Button, Reveal } from '../../components/common';
import { DEFAULT_DONATION_TYPE } from '../../utils/constants';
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
  const { t } = useTranslation();
  const {
    receipt,
    register,
    setValue,
    errors,
    isSubmitting,
    selectedType,
    selectedFrequency,
    selectedCurrencyCode,
    selectedAmount,
    selectedPayment,
    wantsTaxReceipt,
    isAnonymous,
    activeCurrencyMeta,
    activePresets,
    handleCurrencyChange,
    submitHandler,
    handleNewDonation,
  } = useDonationForm(defaultDonationType);

  const activeTypeLabel = t(`donationPage.types.${selectedType}.label`);

  return (
    <section className={styles.pageSection}>
      <div className={styles.container}>
        <Reveal variant="up" className={styles.headerBar}>
          <div className={styles.headerText}>
            <span className={styles.tag}>{t('donationPage.tag')}</span>
            <h1 className={styles.title}>{t('donationPage.title')}</h1>
            <p className={styles.subtitle}>{t('donationPage.subtitle')}</p>
          </div>
          <button
            type="button"
            className={styles.backButton}
            onClick={onBackHome}
          >
            {t('donationPage.backHome')}
          </button>
        </Reveal>

        <Reveal variant="up" delay={80} className={styles.formCard}>
          {receipt ? (
            <DonationSuccessView
              receipt={receipt}
              onBackHome={onBackHome}
              onNewDonation={handleNewDonation}
            />
          ) : (
            <form onSubmit={submitHandler} noValidate>
              <div className={styles.mainColumns}>
                <DonationLeftColumn
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  selectedType={selectedType}
                  selectedFrequency={selectedFrequency}
                  selectedCurrencyCode={selectedCurrencyCode}
                  selectedAmount={selectedAmount}
                  selectedPayment={selectedPayment}
                  activeCurrencyMeta={activeCurrencyMeta}
                  activePresets={activePresets}
                  onCurrencyChange={handleCurrencyChange}
                />
                <DonationRightColumn
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  wantsTaxReceipt={wantsTaxReceipt}
                  isAnonymous={isAnonymous}
                />
              </div>

              <div className={styles.footerBar}>
                <div className={styles.summaryLeft}>
                  <span className={styles.summaryAmount}>
                    {selectedAmount > 0
                      ? `${selectedAmount.toLocaleString('fr-FR')} ${activeCurrencyMeta.symbol}`
                      : `— ${activeCurrencyMeta.symbol}`}
                  </span>
                  <div className={styles.summaryMeta}>
                    <span className={styles.summaryTitle}>
                      {activeTypeLabel} ·{' '}
                      {t(`donationPage.frequencies.${selectedFrequency}`)} (
                      {activeCurrencyMeta.code})
                    </span>
                    <span className={styles.summarySub}>
                      {t('donationPage.summaryPaymentPrefix')}{' '}
                      {t(
                        `donationPage.payments.${selectedPayment}`
                      ).toLowerCase()}
                    </span>
                  </div>
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isSubmitting}
                >
                  {t('donationPage.submitPrefix')} {activeTypeLabel}
                </Button>
              </div>
            </form>
          )}
        </Reveal>

        <DonationTrustBanner />
      </div>
    </section>
  );
}
