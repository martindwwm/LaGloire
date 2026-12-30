import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PAGES, ROUTES } from '../../../hooks/usePageRouter';
import { cookieConsentStorage } from '../../../utils/cookieConsentStorage';
import styles from './Footer.module.css';

const LEGAL_LINKS = [
  { id: 'legal', route: ROUTES[PAGES.legal], i18nKey: 'footer.legal' },
  { id: 'statutes', route: ROUTES[PAGES.statutes], i18nKey: 'footer.statutes' },
  { id: 'privacy', route: ROUTES[PAGES.privacy], i18nKey: 'footer.privacy' },
];

export function FooterBottomBar({ year }) {
  const { t } = useTranslation();

  return (
    <div className={styles.bottomBar}>
      <p>
        © {year} {t('footer.copyright')}
      </p>
      <div className={styles.bottomLinks}>
        {LEGAL_LINKS.map(({ id, route, i18nKey }) => (
          <Link key={id} to={route} className={styles.legalLinkBtn}>
            {t(i18nKey)}
          </Link>
        ))}
        <button
          type="button"
          className={styles.legalLinkBtn}
          onClick={() => cookieConsentStorage.openPreferences()}
        >
          {t('cookies.footerLink')}
        </button>
      </div>
    </div>
  );
}
