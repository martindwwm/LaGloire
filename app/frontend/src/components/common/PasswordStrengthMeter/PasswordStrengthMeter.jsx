import { AlertCircle, CheckCircle2, Circle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../utils/cx';
import { evaluatePasswordStrength } from '../../../utils/passwordPolicy';
import styles from './PasswordStrengthMeter.module.css';

export function PasswordStrengthMeter({ password = '', email = '', fullName = '' }) {
  const { t } = useTranslation();
  const { score, level, rules, extraViolations } = evaluatePasswordStrength(password, {
    email,
    fullName,
  });

  return (
    <div className={styles.container} aria-live="polite">
      <div className={styles.headerRow}>
        <span className={styles.strengthTitle}>{t('passwordPolicy.label')}</span>
        <span className={cx(styles.strengthBadge, styles[`level_${level}`])}>
          {t(`passwordPolicy.levels.${level}`)}
        </span>
      </div>

      <div className={styles.bars} aria-hidden="true">
        {[1, 2, 3, 4].map((index) => (
          <span
            key={index}
            className={cx(
              styles.bar,
              score >= index && styles.barActive,
              score >= index && styles[`level_${level}`]
            )}
          />
        ))}
      </div>

      <ul className={styles.ruleList}>
        {rules.map((rule) => (
          <li
            key={rule.id}
            className={cx(styles.ruleItem, rule.passed && styles.rulePassed)}
          >
            {rule.passed ? (
              <CheckCircle2 size={13} className={styles.icon} aria-hidden="true" />
            ) : (
              <Circle size={13} className={styles.icon} aria-hidden="true" />
            )}
            <span>{t(`passwordPolicy.rules.${rule.id}`)}</span>
          </li>
        ))}
        { password &&
          extraViolations.map((violationId) => (
            <li key={violationId} className={cx(styles.ruleItem, styles.ruleWarn)}>
              <AlertCircle size={13} className={styles.icon} aria-hidden="true" />
              <span>{t(`passwordPolicy.violations.${violationId}`)}</span>
            </li>
          ))}
      </ul>
    </div>
  );
}
