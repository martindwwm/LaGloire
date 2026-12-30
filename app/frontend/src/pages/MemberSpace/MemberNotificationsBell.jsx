import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberSpacePage.module.css';

export function MemberNotificationsBell({ notifications, onSelectTab, onSelectNotification }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const { items, unreadCount, markAllRead, markOneRead } = notifications;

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
    markOneRead(item.id);
    if (onSelectNotification) {
      onSelectNotification(item);
    } else if (item.targetTab) {
      onSelectTab?.(item.targetTab);
    }
    setOpen(false);
  };

  return (
    <div className={styles.notifWrap} ref={wrapRef}>
      <button
        type="button"
        className={styles.notifBellBtn}
        onClick={() => setOpen((v) => !v)}
        aria-label={t('memberSpace.notifications.title')}
      >
        <MemberSpaceIcon name="bell" size={18} />
        {unreadCount > 0 && <span className={styles.notifBadge}>{unreadCount}</span>}
      </button>

      {open && (
        <div className={styles.notifDropdown} role="dialog">
          <div className={styles.notifHeader}>
            <strong>{t('memberSpace.notifications.title')}</strong>
            {unreadCount > 0 && (
              <button type="button" className={styles.notifReadBtn} onClick={markAllRead}>
                <MemberSpaceIcon name="checkAll" size={14} /> {t('memberSpace.notifications.markAllRead')}
              </button>
            )}
          </div>

          <div className={styles.notifList}>
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={cx(styles.notifItem, !item.isRead && styles.notifItemUnread)}
                onClick={() => handleClickItem(item)}
              >
                <span className={styles.notifIcon}>
                  <MemberSpaceIcon name={item.icon} size={16} />
                </span>
                <div className={styles.notifBody}>
                  <strong>{item.title}</strong>
                  <p>{item.body}</p>
                  <span>{item.date}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
