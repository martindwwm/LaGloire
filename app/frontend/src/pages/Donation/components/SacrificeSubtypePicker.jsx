import { useTranslation } from 'react-i18next';
import { SACRIFICE_SUBTYPE_OPTIONS } from '../../../utils/constants';
import { cx } from '../../../utils/cx';
import { VALIDATE } from '../donationHelpers';
import styles from '../DonationLeftColumn.module.css';

export function SacrificeSubtypePicker({ selectedSacrificeSubtype, setValue }) {
  const { t } = useTranslation();

  return (
    <div className={styles.subtypeBox}>
      <span className={styles.subtypeLabel}>
        {t('donationPage.sacrificeSubtypeLabel')}
      </span>
      <div className={styles.subtypeGrid} role="radiogroup">
        {SACRIFICE_SUBTYPE_OPTIONS.map((sub) => {
          const isSubSelected = selectedSacrificeSubtype === sub.value;
          return (
            <button
              key={sub.value}
              type="button"
              role="radio"
              aria-checked={isSubSelected}
              className={cx(
                styles.subtypeBtn,
                isSubSelected && styles.subtypeBtnActive
              )}
              onClick={() => setValue('sacrificeSubtype', sub.value, VALIDATE)}
            >
              {t(`donationPage.sacrificeSubtypes.${sub.value}.shortLabel`)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
