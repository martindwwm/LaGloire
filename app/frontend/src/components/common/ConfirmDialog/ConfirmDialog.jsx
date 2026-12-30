import { useTranslation } from 'react-i18next';
import { Modal } from '../Modal/Modal';
import styles from './ConfirmDialog.module.css';

/**
 * Modale de confirmation cohérente avec la charte (remplace `window.confirm`).
 */
export function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel,
  cancelLabel,
  danger = true,
  onConfirm,
  onCancel,
}) {
  const { t } = useTranslation();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title={title || t('adminSpace.confirm.title')}
    >
      <p className={styles.message}>{message}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          {cancelLabel || t('adminSpace.confirm.cancelBtn')}
        </button>
        <button
          type="button"
          className={danger ? styles.dangerBtn : styles.confirmBtn}
          onClick={onConfirm}
        >
          {confirmLabel || t('adminSpace.confirm.confirmBtn')}
        </button>
      </div>
    </Modal>
  );
}
