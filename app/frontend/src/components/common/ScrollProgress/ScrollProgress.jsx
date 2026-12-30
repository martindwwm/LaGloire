import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SPRING_SOFT } from '../../../utils/motion';
import styles from './ScrollProgress.module.css';

export function ScrollProgress({ progress = 0, onScrollTop }) {
  const { t } = useTranslation();
  const showBackToTop = progress > 0.18;

  return (
    <AnimatePresence>
      {showBackToTop && (
        <motion.button
          type="button"
          onClick={onScrollTop}
          className={styles.backToTop}
          aria-label={t('common.backToTop')}
          initial={{ opacity: 0, y: 20, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.85 }}
          whileHover={{ y: -4, scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={SPRING_SOFT}
        >
          <ArrowUp size={20} strokeWidth={2.4} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
