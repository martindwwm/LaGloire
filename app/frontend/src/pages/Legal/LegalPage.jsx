import { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Reveal } from '../../components/common';
import { LEGAL_DOCUMENTS } from '../../components/layout/Footer/legalDocumentsData';
import { PAGES, ROUTES } from '../../hooks/usePageRouter';
import { cookieConsentStorage } from '../../utils/cookieConsentStorage';
import { cx } from '../../utils/cx';
import styles from './LegalPage.module.css';

const LEGAL_TABS = [
  { id: 'legal', route: ROUTES[PAGES.legal], i18nKey: 'footer.legal' },
  { id: 'statutes', route: ROUTES[PAGES.statutes], i18nKey: 'footer.statutes' },
  { id: 'privacy', route: ROUTES[PAGES.privacy], i18nKey: 'footer.privacy' },
];

/**
 * Page publique dédiée aux documents institutionnels et réglementaires
 * (/mentions-legales, /statuts, /politique-de-confidentialite).
 */
export function LegalPage({ docType = 'legal', onBackHome }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';
  const doc = LEGAL_DOCUMENTS[lang]?.[docType] || LEGAL_DOCUMENTS[lang].legal;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [docType]);

  return (
    <section className={styles.pageSection}>
      <div className={styles.container}>
        <div className={styles.topBar}>
          <button type="button" className={styles.backBtn} onClick={onBackHome}>
            {t('donationPage.backHome')}
          </button>

          <nav className={styles.tabNav} aria-label={doc.title}>
            {LEGAL_TABS.map(({ id, route, i18nKey }) => (
              <Link
                key={id}
                to={route}
                className={cx(styles.tabLink, docType === id && styles.tabLinkActive)}
                aria-current={docType === id ? 'page' : undefined}
              >
                {t(i18nKey)}
              </Link>
            ))}
          </nav>
        </div>

        <Reveal variant="up" delay={60} className={styles.docCard}>
          <header className={styles.docHeader}>
            <span className={styles.docBadge}>
              <ShieldCheck size={14} aria-hidden="true" />
              <span>LaGloire — Information officielle</span>
            </span>
            <h1 className={styles.docTitle}>{doc.title}</h1>
          </header>

          <div className={styles.docBody}>
            {doc.sections.map((section) => (
              <section key={section.heading} className={styles.docSection}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {docType === 'privacy' && (
            <div className={styles.cookieShortcut}>
              <button
                type="button"
                className={styles.cookieShortcutBtn}
                onClick={() => cookieConsentStorage.openPreferences()}
              >
                {t('cookies.footerLink')}
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
