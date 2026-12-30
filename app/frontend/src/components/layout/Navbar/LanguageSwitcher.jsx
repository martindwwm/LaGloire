import { motion } from 'framer-motion';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../utils/cx';
import { SPRING_SNAPPY } from '../../../utils/motion';
import styles from './Navbar.module.css';

const LANGUAGES = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
];

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const switcherId = useId();
  const currentLang = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';

  return (
    <div
      className={styles.langSwitch}
      role="group"
      aria-label={t('nav.langLabel')}
    >
      {LANGUAGES.map((lang) => {
        const isActive = currentLang === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            aria-pressed={isActive}
            className={cx(styles.langBtn, isActive && styles.langBtnActive)}
            onClick={() => i18n.changeLanguage(lang.code)}
          >
            {isActive && (
              <motion.span
                layoutId={`navbar-lang-pill-${switcherId}`}
                className={styles.langActivePill}
                transition={SPRING_SNAPPY}
              />
            )}
            <span className={styles.langText}>{lang.label}</span>
          </button>
        );
      })}
    </div>
  );
}
