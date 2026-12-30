import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import styles from './MembershipModal.module.css';

export function MembershipAuthTabs({ activeTab, onSelectTab }) {
  const { t } = useTranslation();

  return (
    <div className={styles.tabBar} role="tablist">
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'register'}
        className={cx(styles.tabBtn, activeTab === 'register' && styles.tabBtnActive)}
        onClick={() => onSelectTab('register')}
      >
        {t('membershipModal.tabRegister')}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'login'}
        className={cx(styles.tabBtn, activeTab === 'login' && styles.tabBtnActive)}
        onClick={() => onSelectTab('login')}
      >
        {t('membershipModal.tabLogin')}
      </button>
    </div>
  );
}
