import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from '../../../components/common';
import { SECTION_IDS } from '../../../config/site';
import { cx } from '../../../utils/cx';
import { EASE_OUT_EXPO, SPRING_SNAPPY } from '../../../utils/motion';
import sharedStyles from '../HomePage.module.css';
import styles from './FaqSection.module.css';

export function FaqSection() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState(0);
  const faqItems = t('faq.items', { returnObjects: true });

  return (
    <section
      id={SECTION_IDS.faq}
      className={`${sharedStyles.section} ${sharedStyles.sectionAlt}`}
    >
      <div className={sharedStyles.container}>
        <SectionHeader
          tag={t('faq.tag')}
          title={t('faq.title')}
          subtitle={t('faq.subtitle')}
          align="center"
        />

        <StaggerGroup stagger={0.1} className={styles.faqAccordion}>
          {faqItems.map((item, index) => {
            const isOpen = openFaq === index;
            const answerId = `faq-answer-${index}`;
            const questionId = `faq-question-${index}`;

            return (
              <StaggerItem
                key={item.q}
                variant="up"
                className={cx(styles.faqItem, isOpen && styles.faqItemOpen)}
              >
                <button
                  id={questionId}
                  type="button"
                  className={styles.faqQuestion}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                >
                  <span>{item.q}</span>
                  <motion.span
                    className={cx(
                      styles.faqIcon,
                      isOpen && styles.faqIconOpen
                    )}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      className={styles.faqCollapseInner}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                    >
                      <p className={styles.faqAnswer}>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
