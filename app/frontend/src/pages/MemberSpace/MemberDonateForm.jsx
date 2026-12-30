import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/common';
import {
  DONATION_CURRENCIES,
  DONATION_PAYMENT_METHODS,
  ONLINE_PAYMENT_METHOD,
} from '../../utils/constants';
import { cx } from '../../utils/cx';
import { BankTransferInstructionsCard } from '../Donation/BankTransferInstructionsCard';
import { formatCurrencyAmount } from '../Donation/donationHelpers';
import { MemberDonateAmountField } from './MemberDonateAmountField';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import { useMemberDonate } from './useMemberDonate';
import styles from './MemberSpaceTabs.module.css';

const PAYMENT_META = {
  card: {
    icon: 'creditCard',
    badgeKey: 'memberSpace.donations.paymentCardBadge',
    descKey: 'memberSpace.donations.paymentCardDesc',
  },
  transfer: {
    icon: 'landmark',
    badgeKey: 'memberSpace.donations.paymentTransferBadge',
    descKey: 'memberSpace.donations.paymentTransferDesc',
  },
};

export function MemberDonateForm({ user, onReload, selectedCurrency, onSelectCurrency }) {
  const { t } = useTranslation();
  const typeLabels = t('memberSpace.donations.types', { returnObjects: true }) || {};
  const freqLabels = t('memberSpace.donations.frequencies', { returnObjects: true }) || {};
  const payLabels = t('memberSpace.donations.payments', { returnObjects: true }) || {};
  const {
    register,
    form,
    activePresets,
    currencySymbol,
    chargeQuote,
    bankTransfer,
    clearBankTransfer,
    updateField,
    submitting,
    handleSubmit,
  } = useMemberDonate(user, onReload, selectedCurrency, onSelectCurrency);
  const isCardPayment = form.paymentMethod === ONLINE_PAYMENT_METHOD;
  const showConversion = isCardPayment && chargeQuote?.converted;
  const submitLabel = isCardPayment
    ? t('memberSpace.donations.submitCardBtn')
    : t('memberSpace.donations.submitTransferBtn');

  return (
    <section className={styles.panelCard}>
      <div className={styles.panelHeader}>
        <div className={styles.panelHeaderText}>
          <h2 className={styles.panelTitle}>{t('memberSpace.donations.formTitle')}</h2>
          <p className={styles.panelSubtitle}>{t('memberSpace.donations.formSubtitle')}</p>
        </div>
        <span className={styles.memberLinkedPill}>
          <MemberSpaceIcon name="verified" size={15} />
          <span>{t('memberSpace.donations.memberLinkedBadge')} <strong>{user.fullName}</strong></span>
        </span>
      </div>

      <form className={styles.donateFormStack} onSubmit={handleSubmit} noValidate>
        <div className={styles.formRowThree}>
          <label className={styles.fieldGroup}>
            <span>{t('memberSpace.donations.colType')}</span>
            <select className={styles.input} {...register('donationType')}>
              {Object.entries(typeLabels).map(([val, label]) => <option key={val} value={val}>{label}</option>)}
            </select>
          </label>

          <label className={styles.fieldGroup}>
            <span>{t('memberSpace.donations.colFrequency')}</span>
            <select className={styles.input} {...register('frequency')}>
              <option value="once">{freqLabels.once}</option>
              <option value="monthly">{freqLabels.monthly}</option>
            </select>
          </label>

          <label className={styles.fieldGroup}>
            <span>{t('memberSpace.donations.currencyLabel')}</span>
            <select
              className={styles.input}
              value={form.currency}
              onChange={(e) => updateField('currency', e.target.value)}
              required
            >
              <option value="">{t('memberSpace.donations.currencyPlaceholder')}</option>
              {DONATION_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {t(`donationPage.currencies.${c.code}`)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <MemberDonateAmountField
          amount={form.amount}
          presets={activePresets}
          currencySymbol={currencySymbol}
          updateField={updateField}
        />

        <div className={styles.fieldGroupFull}>
          <span>{t('memberSpace.donations.paymentLabel')}</span>
          <div className={styles.paymentMethodGrid} role="radiogroup" aria-label={t('memberSpace.donations.paymentLabel')}>
            {DONATION_PAYMENT_METHODS.map((method) => {
              const isSelected = form.paymentMethod === method.value;
              const meta = PAYMENT_META[method.value] || PAYMENT_META.card;
              return (
                <motion.button
                  key={method.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  whileHover={{ y: -2 }}
                  className={cx(styles.paymentOptionCard, isSelected && styles.paymentOptionCardActive)}
                  onClick={() => updateField('paymentMethod', method.value)}
                >
                  <div className={styles.paymentOptionTop}>
                    <span className={cx(styles.paymentOptionIcon, isSelected && styles.paymentOptionIconActive)}>
                      <MemberSpaceIcon name={meta.icon} size={19} />
                    </span>
                    <span className={cx(styles.paymentOptionBadge, isSelected && styles.paymentOptionBadgeActive)}>
                      {isSelected && <MemberSpaceIcon name="verified" size={13} />}
                      <span>{isSelected ? t('memberSpace.donations.paymentSelectedBadge') : t(meta.badgeKey)}</span>
                    </span>
                  </div>
                  <div className={styles.paymentOptionBody}>
                    <strong>{payLabels[method.value] || method.value}</strong>
                    <p>{t(meta.descKey)}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        <label className={styles.fieldGroupFull}>
          <span>{t('memberSpace.donations.intentionLabel')}</span>
          <input
            type="text"
            className={styles.input}
            placeholder={t('memberSpace.donations.intentionPlaceholder')}
            {...register('prayerIntention')}
          />
        </label>

        <label className={styles.checkboxRow}>
          <input type="checkbox" {...register('wantsTaxReceipt')} />
          <span>{t('memberSpace.donations.taxReceiptLabel')}</span>
        </label>

        <div className={styles.donateSubmitRow}>
          {showConversion && (
            <p className={styles.subNote}>
              {t('donationPage.conversionNotice', {
                charged: formatCurrencyAmount(
                  chargeQuote.chargedAmount,
                  chargeQuote.chargedCurrency
                ),
              })}
            </p>
          )}
          <Button type="submit" variant="primary" isLoading={submitting}>
            {submitLabel} ({Number(form.amount || 0).toLocaleString()} {form.currency || currencySymbol})
          </Button>
        </div>
      </form>

      {bankTransfer && (
        <div style={{ marginTop: 20 }}>
          <BankTransferInstructionsCard
            instructions={bankTransfer}
            onClose={clearBankTransfer}
          />
        </div>
      )}
    </section>
  );
}
