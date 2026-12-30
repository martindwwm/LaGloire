import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Reveal, SectionHeader } from "../../../components/common";
import { SECTION_IDS } from "../../../config/site";
import { ContactDetailsList } from "./ContactDetailsList";
import { ContactForm } from "./ContactForm";
import { ContactSuccessCard } from "./ContactSuccessCard";
import sharedStyles from "../HomePage.module.css";
import styles from "./ContactSection.module.css";

export function ContactSection() {
  const { t } = useTranslation();
  const [submittedContact, setSubmittedContact] = useState(null);
  const contactDetails = t("contact.details", { returnObjects: true });

  return (
    <section id={SECTION_IDS.contact} className={sharedStyles.section}>
      <div className={sharedStyles.container}>
        <SectionHeader
          tag={t("contact.tag")}
          title={t("contact.title")}
          subtitle={t("contact.subtitle")}
        />

        <div className={styles.contactGrid}>
          <ContactDetailsList details={contactDetails} />

          <Reveal variant="right" delay={120}>
            <AnimatePresence mode="wait">
              {submittedContact ? (
                <ContactSuccessCard
                  key="contact-success"
                  name={submittedContact.name}
                  onReset={() => setSubmittedContact(null)}
                />
              ) : (
                <ContactForm
                  key="contact-form"
                  onSubmitted={setSubmittedContact}
                />
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
