import { useTranslation } from 'react-i18next';
import { DONATION_FREQUENCIES } from '../../../utils/constants';
import { cx } from '../../../utils/cx';
import { VALIDATE } from '../donationHelpers';
import styles from '../DonationLeftColumn.module.css';

export function FrequencyToggle({ selectedFrequency, setValue }) {
  const { t } = useTranslation();

  return (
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
            onClick={() => setValue('frequency', freq.value, VALIDATE)}
          >
            {t(`donationPage.frequencies.${freq.value}`)}
          </button>
        );
      })}
    </div>
  );
}
