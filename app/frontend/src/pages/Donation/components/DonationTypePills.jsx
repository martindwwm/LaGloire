import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { DONATION_TYPE_OPTIONS } from '../../../utils/constants';
import { cx } from '../../../utils/cx';
import { SPRING_SNAPPY } from '../../../utils/motion';
import { VALIDATE } from '../donationHelpers';
import styles from '../DonationLeftColumn.module.css';

export function DonationTypePills({ selectedType, setValue }) {
  const { t } = useTranslation();

  return (
    <div className={styles.typePills} role="radiogroup">
      {DONATION_TYPE_OPTIONS.map((option) => {
        const isSelected = selectedType === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            className={cx(styles.typePill, isSelected && styles.typePillActive)}
            onClick={() => setValue('donationType', option.value, VALIDATE)}
          >
            {isSelected && (
              <motion.span
                layoutId="active-donation-type-pill"
                className={styles.activeTypeBg}
                transition={SPRING_SNAPPY}
              />
            )}
            <span className={styles.typeTitle}>
              {t(`donationPage.types.${option.value}.label`)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
