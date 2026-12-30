import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import styles from '../MemberSpace/MemberSpacePage.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

/** Cloche de notifications interactive dans l'en-tête de l'Espace Admin. */
export function AdminNotificationsBell({ notifications, onSelectNotification }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const { items = [], unreadCount = 0, markAllRead, markOneRead } = notifications || {};

  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleClickItem = (item) => {
    markOneRead?.(item.id);
    onSelectNotification?.(item);
    setOpen(false);
  };

  return (
    <div className={styles.notifWrap} ref={wrapRef}>
      <button
        type="button"
        className={styles.notifBellBtn}
        onClick={() => setOpen((v) => !v)}
        aria-label={t('adminSpace.notifications.title')}
        aria-expanded={open}
      >
        <AdminSpaceIcon name="bell" size={18} />
        {unreadCount > 0 && <span className={styles.notifBadge}>{unreadCount}</span>}
      </button>

      {open && (
        <div className={styles.notifDropdown} role="dialog" aria-label={t('adminSpace.notifications.title')}>
          <div className={styles.notifHeader}>
            <strong>{t('adminSpace.notifications.title')}</strong>
            {unreadCount > 0 && (
              <button type="button" className={styles.notifReadBtn} onClick={markAllRead}>
                <AdminSpaceIcon name="checkAll" size={14} /> {t('adminSpace.notifications.markAllRead')}
              </button>
            )}
          </div>

          <div className={styles.notifList}>
            {items.length === 0 ? (
              <div className={styles.notifItem}>
                <div className={styles.notifBody}>
                  <p>{t('adminSpace.notifications.empty')}</p>
                </div>
              </div>
            ) : (
              items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={cx(styles.notifItem, !item.isRead && styles.notifItemUnread)}
                  onClick={() => handleClickItem(item)}
                >
                  <span className={styles.notifIcon}>
                    <AdminSpaceIcon name={item.icon} size={16} />
                  </span>
                  <div className={styles.notifBody}>
                    <strong>{item.title}</strong>
                    <p>{item.body}</p>
                    <span>{item.date}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
