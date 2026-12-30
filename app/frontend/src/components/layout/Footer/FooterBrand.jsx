import { useTranslation } from "react-i18next";
import logoImg from "../../../assets/LaGloire-removebg-preview.png";
import { MEMBERSHIP_TIERS } from "../../../utils/constants";
import styles from "./Footer.module.css";

export function FooterBrand({ onOpenMembership }) {
  const { t } = useTranslation();

  return (
    <div className={styles.brandCol}>
      <div className={styles.brandTitle}>
        <img
          src={logoImg}
          alt="Logo LaGloire"
          className={styles.brandLogoImg}
        />
        <div className={styles.brandTextGroup}>
          <span>{t("nav.brandName")}</span>
          <span className={styles.brandSub}>{t("nav.brandSub")}</span>
        </div>
      </div>
      <p className={styles.brandDesc}>{t("footer.brandDesc")}</p>
      <div className={styles.brandCtaWrap}>
        <button
          type="button"
          className={styles.brandCtaButton}
          onClick={() => onOpenMembership(MEMBERSHIP_TIERS.MEMBER)}
        >
          {t("footer.joinCta")}
        </button>
      </div>
    </div>
  );
}
