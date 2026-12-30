import { useTranslation } from 'react-i18next';
import { DONATION_TYPES } from '../../utils/constants';
import { DonationTypePills } from './components/DonationTypePills';
import { SacrificeSubtypePicker } from './components/SacrificeSubtypePicker';
import { getTypeKeyPrefix } from './donationHelpers';
import styles from './DonationLeftColumn.module.css';

export function DonationTypeSelector({
  register,
  setValue,
  selectedType,
  selectedSacrificeSubtype,
}) {
  const { t } = useTranslation();
  const isSacrifice = selectedType === DONATION_TYPES.SACRIFICE;
  const keyPrefix = getTypeKeyPrefix(selectedType, selectedSacrificeSubtype);

  return (
    <div className={styles.sectionBlock}>
      <span className={styles.sectionLabel}>
        {t('donationPage.step1Title')}
      </span>
      <input type="hidden" {...register('donationType')} />
      <input type="hidden" {...register('sacrificeSubtype')} />
      <DonationTypePills selectedType={selectedType} setValue={setValue} />

      {isSacrifice && (
        <SacrificeSubtypePicker
          selectedSacrificeSubtype={selectedSacrificeSubtype}
          setValue={setValue}
        />
      )}

      <div className={styles.descriptionCallout}>
        <strong>{t(`${keyPrefix}.label`)}</strong> —{' '}
        {t(`${keyPrefix}.description`)}
      </div>
    </div>
  );
}
