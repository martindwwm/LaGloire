import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { EASE_OUT_EXPO } from "../../../utils/motion";
import sharedStyles from "../HomePage.module.css";
import styles from "./ContactSection.module.css";

export function ContactSuccessCard({ name, onReset }) {
  const { t } = useTranslation();

  return (
    <motion.div
      key="contact-success"
      className={styles.contactSuccessCard}
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.97 }}
      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
    >
      <div className={styles.contactSuccessBadge} aria-hidden="true">
        ✓
      </div>
      <h3 className={styles.contactSuccessTitle}>
        {t("contact.form.successTitle")}
      </h3>
      <p className={styles.contactSuccessText}>
        {t("contact.form.successTextBefore")} <strong>{name}</strong>.{" "}
        {t("contact.form.successTextAfter")}
      </p>
      <motion.button
        type="button"
        className={sharedStyles.btnBookTable}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={onReset}
      >
        {t("contact.form.sendAnother")}
      </motion.button>
    </motion.div>
  );
}
