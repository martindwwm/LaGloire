import { AnimatePresence, motion } from "framer-motion";
import { StaggerItem } from "../../../components/common";
import { cx } from "../../../utils/cx";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "../../../utils/motion";
import styles from "./FaqSection.module.css";

export function FaqItem({ item, index, isOpen, onToggle }) {
  const answerId = `faq-answer-${index}`;
  const questionId = `faq-question-${index}`;

  return (
    <StaggerItem
      variant="up"
      className={cx(styles.faqItem, isOpen && styles.faqItemOpen)}
    >
      <button
        id={questionId}
        type="button"
        className={styles.faqQuestion}
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={onToggle}
      >
        <span>{item.q}</span>
        <motion.span
          className={cx(styles.faqIcon, isOpen && styles.faqIconOpen)}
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
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
          >
            <p className={styles.faqAnswer}>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </StaggerItem>
  );
}
