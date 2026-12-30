import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../Button/Button';
import { Modal } from '../Modal/Modal';
import styles from './CookieConsent.module.css';

const CATEGORY_KEYS = ['necessary', 'preferences', 'analytics'];

/**
 * Modale de personnalisation granulaire des cookies (RGPD / CNIL).
 * Chaque catégorie optionnelle est contrôlée par un interrupteur accessible (`role="switch"`).
 */
export function CookiePreferencesModal({
  isOpen,
  initialPreferences,
  onClose,
  onSave,
  onAcceptAll,
  onRejectAll,
  onOpenPrivacy,
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(() => ({
    necessary: true,
    preferences: Boolean(initialPreferences?.preferences),
    analytics: Boolean(initialPreferences?.analytics),
  }));

  const toggleCategory = (key) => {
    if (key === 'necessary') return;
    setDraft((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('cookies.modal.title')} size="wide">
      <div className={styles.modalBody}>
        <p className={styles.modalIntro}>{t('cookies.modal.intro')}</p>

        <div className={styles.categoryList}>
          {CATEGORY_KEYS.map((key) => {
            const isNecessary = key === 'necessary';
            const checked = isNecessary ? true : Boolean(draft[key]);

            return (
              <div key={key} className={styles.categoryCard}>
                <div className={styles.categoryHeader}>
                  <div className={styles.categoryTitleWrap}>
                    <h3 className={styles.categoryTitle}>
                      {t(`cookies.modal.categories.${key}.title`)}
                    </h3>
                    {isNecessary && (
                      <span className={styles.alwaysActiveBadge}>
                        {t('cookies.modal.alwaysActive')}
                      </span>
                    )}
                  </div>

                  {!isNecessary && (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      aria-label={t(`cookies.modal.categories.${key}.title`)}
                      className={`${styles.switchBtn} ${checked ? styles.switchOn : ''}`}
                      onClick={() => toggleCategory(key)}
                    >
                      <span className={styles.switchThumb} />
                    </button>
                  )}
                </div>

                <p className={styles.categoryDesc}>
                  {t(`cookies.modal.categories.${key}.description`)}
                </p>
                <p className={styles.categoryExamples}>
                  {t(`cookies.modal.categories.${key}.examples`)}
                </p>
              </div>
            );
          })}
        </div>

        <div className={styles.metaRow}>
          <span>{t('cookies.modal.retentionNote')}</span>
          <button type="button" className={styles.privacyLinkBtn} onClick={onOpenPrivacy}>
            {t('cookies.modal.privacyLink')}
          </button>
        </div>

        <div className={styles.modalActions}>
          <Button type="button" variant="secondary" size="sm" onClick={onRejectAll}>
            {t('cookies.modal.rejectAll')}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => onSave(draft)}
          >
            {t('cookies.modal.saveSelection')}
          </Button>
          <Button type="button" variant="primary" size="sm" onClick={onAcceptAll}>
            {t('cookies.modal.acceptAll')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
