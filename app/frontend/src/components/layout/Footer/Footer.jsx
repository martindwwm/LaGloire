import { useTranslation } from 'react-i18next';
import logoImg from '../../../assets/LaGloire-removebg-preview.png';
import { FOOTER_LINKS, SECTION_IDS } from '../../../config/site';
import { MEMBERSHIP_TIERS } from '../../../utils/constants';
import { NewsletterForm } from './NewsletterForm';
import styles from './Footer.module.css';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onOpenMembership, onNavigate }) {
  const { t } = useTranslation();
  const currentYear = CURRENT_YEAR;

  const handleNavClick = (sectionId) => (event) => {
    if (onNavigate) onNavigate(sectionId, event);
  };

  const handleMembershipLink = (tier) => (event) => {
    event.preventDefault();
    onOpenMembership(tier);
  };

  const participateLinks = [
    {
      key: 'member',
      href: `#${SECTION_IDS.membership}`,
      label: `${t('footer.membershipYear')} ${currentYear}`,
      onClick: handleMembershipLink(MEMBERSHIP_TIERS.MEMBER),
    },
    {
      key: 'volunteer',
      href: `#${SECTION_IDS.membership}`,
      label: t('footer.volunteering'),
      onClick: handleMembershipLink(MEMBERSHIP_TIERS.VOLUNTEER),
    },
    {
      key: 'donor',
      href: `#${SECTION_IDS.membership}`,
      label: t('footer.donate'),
      onClick: handleMembershipLink(MEMBERSHIP_TIERS.DONOR),
    },
    {
      key: 'contact',
      href: `#${SECTION_IDS.contact}`,
      label: t('nav.contact'),
      onClick: handleNavClick(SECTION_IDS.contact),
    },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <div className={styles.brandTitle}>
              <img
                src={logoImg}
                alt="Logo LaGloire"
                className={styles.brandLogoImg}
              />
              <div className={styles.brandTextGroup}>
                <span>{t('nav.brandName')}</span>
                <span className={styles.brandSub}>{t('nav.brandSub')}</span>
              </div>
            </div>
            <p className={styles.brandDesc}>{t('footer.brandDesc')}</p>
            <div className={styles.brandCtaWrap}>
              <button
                type="button"
                className={styles.brandCtaButton}
                onClick={() => onOpenMembership(MEMBERSHIP_TIERS.MEMBER)}
              >
                {t('footer.joinCta')}
              </button>
            </div>
          </div>

          <div>
            <h4 className={styles.colTitle}>{t('footer.navTitle')}</h4>
            <ul className={styles.linkList}>
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={handleNavClick(link.id)}>
                    {t(link.i18nKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={styles.colTitle}>{t('footer.participateTitle')}</h4>
            <ul className={styles.linkList}>
              {participateLinks.map((item) => (
                <li key={item.key}>
                  <a href={item.href} onClick={item.onClick}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={styles.colTitle}>{t('footer.infoTitle')}</h4>
            <p className={styles.newsletterLead}>{t('footer.newsletterLead')}</p>
            <NewsletterForm />
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>
            © {currentYear} {t('footer.copyright')}
          </p>
          <div className={styles.bottomLinks}>
            <a href="#mentions">{t('footer.legal')}</a>
            <a href="#statuts">{t('footer.statutes')}</a>
            <a href="#confidentialite">{t('footer.privacy')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
