import { useTranslation } from "react-i18next";
import { FooterBottomBar } from "./FooterBottomBar";
import { FooterBrand } from "./FooterBrand";
import { FooterLinkColumn } from "./FooterLinkColumn";
import { NewsletterForm } from "./NewsletterForm";
import { useFooterLinks } from "./useFooterLinks";
import styles from "./Footer.module.css";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onOpenMembership, onNavigate }) {
  const { t } = useTranslation();
  const { navLinks, participateLinks } = useFooterLinks({
    year: CURRENT_YEAR,
    onOpenMembership,
    onNavigate,
  });

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <FooterBrand onOpenMembership={onOpenMembership} />
          <FooterLinkColumn title={t("footer.navTitle")} links={navLinks} />
          <FooterLinkColumn
            title={t("footer.participateTitle")}
            links={participateLinks}
          />
          <div>
            <h4 className={styles.colTitle}>{t("footer.infoTitle")}</h4>
            <p className={styles.newsletterLead}>
              {t("footer.newsletterLead")}
            </p>
            <NewsletterForm />
          </div>
        </div>
        <FooterBottomBar year={CURRENT_YEAR} />
      </div>
    </footer>
  );
}
