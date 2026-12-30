import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../utils/cx';
import styles from './PasswordInput.module.css';

export function PasswordInput({ className, ...props }) {
  const [visible, setVisible] = useState(false);
  const { t } = useTranslation();

  const label = visible
    ? t('membershipModal.hidePassword', { defaultValue: 'Masquer le mot de passe' })
    : t('membershipModal.showPassword', { defaultValue: 'Afficher le mot de passe' });

  return (
    <div className={styles.wrapper}>
      <input
        {...props}
        type={visible ? 'text' : 'password'}
        className={cx(className, styles.inputWithToggle)}
      />
      <button
        type="button"
        className={styles.toggleBtn}
        onClick={(e) => {
          e.preventDefault();
          setVisible((prev) => !prev);
        }}
        aria-label={label}
        title={label}
      >
        {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}
