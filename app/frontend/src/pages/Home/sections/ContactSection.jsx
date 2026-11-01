import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Reveal,
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from '../../../components/common';
import { SECTION_IDS } from '../../../config/site';
import { EASE_OUT_EXPO } from '../../../utils/motion';
import { ContactForm } from './ContactForm';
import sharedStyles from '../HomePage.module.css';
import styles from './ContactSection.module.css';

export function ContactSection() {
  const { t } = useTranslation();
  const [submittedContact, setSubmittedContact] = useState(null);
  const contactDetails = t('contact.details', { returnObjects: true });

  return (
    <section id={SECTION_IDS.contact} className={sharedStyles.section}>
      <div className={sharedStyles.container}>
        <SectionHeader
          tag={t('contact.tag')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className={styles.contactGrid}>
          <StaggerGroup stagger={0.1} className={styles.contactInfo}>
            {contactDetails.map((item) => (
              <StaggerItem
                key={item.label}
                variant="left"
                className={styles.contactItem}
              >
                <span className={styles.contactLabel}>{item.label}</span>
                {item.href ? (
                  <a href={item.href} className={styles.contactValLink}>
                    {item.value}
                  </a>
                ) : (
                  <span className={styles.contactVal}>{item.value}</span>
                )}
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal variant="right" delay={120}>
            <AnimatePresence mode="wait">
              {submittedContact ? (
                <motion.div
                  key="contact-success"
                  className={styles.contactSuccessCard}
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                >
                  <div
                    className={styles.contactSuccessBadge}
                    aria-hidden="true"
                  >
                    ✓
                  </div>
                  <h3 className={styles.contactSuccessTitle}>
                    {t('contact.form.successTitle')}
                  </h3>
                  <p className={styles.contactSuccessText}>
                    {t('contact.form.successTextBefore')}{' '}
                    <strong>{submittedContact.name}</strong>.{' '}
                    {t('contact.form.successTextAfter')}
                  </p>
                  <motion.button
                    type="button"
                    className={sharedStyles.btnBookTable}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSubmittedContact(null)}
                  >
                    {t('contact.form.sendAnother')}
                  </motion.button>
                </motion.div>
              ) : (
                <ContactForm onSubmitted={setSubmittedContact} />
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
