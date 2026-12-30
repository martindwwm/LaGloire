import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FormField } from "../../../components/common";
import { cx } from "../../../utils/cx";
import { EASE_OUT_EXPO } from "../../../utils/motion";
import { useContactForm } from "./useContactForm";
import sharedStyles from "../HomePage.module.css";
import styles from "./ContactSection.module.css";

export function ContactForm({ onSubmitted }) {
  const { t } = useTranslation();
  const { field, errors, isSubmitting, onSubmit } = useContactForm(onSubmitted);

  const controlProps = (name, base = styles.formInput) => ({
    id: `contact-${name}`,
    placeholder: t(`contact.form.${name}Placeholder`),
    "aria-invalid": Boolean(errors[name]),
    className: cx(base, errors[name] && styles.formInputError),
    ...field(name),
  });

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    label: t(`contact.form.${name}Label`),
    error: errors[name]?.message,
  });

  return (
    <motion.form
      key="contact-form"
      className={styles.contactForm}
      onSubmit={onSubmit}
      noValidate
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
    >
      <FormField {...fieldProps("name")}>
        <input type="text" autoComplete="name" {...controlProps("name")} />
      </FormField>

      <FormField {...fieldProps("email")}>
        <input type="email" autoComplete="email" {...controlProps("email")} />
      </FormField>

      <FormField {...fieldProps("message")}>
        <textarea rows={4} {...controlProps("message", styles.formTextarea)} />
      </FormField>

      <motion.button
        type="submit"
        disabled={isSubmitting}
        className={sharedStyles.btnOrderNow}
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
      >
        {isSubmitting ? t("contact.form.submitting") : t("contact.form.submit")}
      </motion.button>
    </motion.form>
  );
}
