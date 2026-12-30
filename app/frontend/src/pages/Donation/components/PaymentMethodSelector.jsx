import { useTranslation } from 'react-i18next';
import { DONATION_PAYMENT_METHODS } from '../../../utils/constants';
import { cx } from '../../../utils/cx';
import { VALIDATE } from '../donationHelpers';
import styles from '../DonationLeftColumn.module.css';

export function PaymentMethodSelector({ register, setValue, selectedPayment }) {
  const { t } = useTranslation();

  return (
    <div className={styles.sectionBlock}>
      <span className={styles.sectionLabel}>
        {t('donationPage.step3Title')}
      </span>
      <input type="hidden" {...register('paymentMethod')} />
      <div className={styles.paymentRow} role="radiogroup">
        {DONATION_PAYMENT_METHODS.map((method) => {
          const isSelected = selectedPayment === method.value;
          return (
            <button
              key={method.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={cx(
                styles.paymentBtn,
                isSelected && styles.paymentBtnActive
              )}
              onClick={() => setValue('paymentMethod', method.value, VALIDATE)}
            >
              {t(`donationPage.payments.${method.value}`)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
