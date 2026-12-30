import { useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { apiService } from '../../api/endpoints';
import { ConfirmDialog, Pagination } from '../../components/common';
import { usePagination } from '../../hooks/usePagination';
import { MemberSpaceIcon } from './MemberSpaceIcon';
import styles from './MemberSpaceTabs.module.css';

export function MemberPrayerHistory({ messages = [], onReload }) {
  const { t } = useTranslation();
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const pagination = usePagination(messages, 8);

  const handleToggle = async (id) => {
    try {
      await apiService.toggleMemberPrayerStatus(id);
      await onReload?.();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleConfirmDelete = async () => {
    const id = deleteTargetId;
    setDeleteTargetId(null);
    if (!id) return;
    try {
      await apiService.deleteMemberPrayer(id);
      toast.success(t('memberSpace.prayers.deletedToast'));
      await onReload?.();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <section className={styles.panelCard}>
      <h3 className={styles.panelTitle}>{t('memberSpace.prayers.historyTitle')}</h3>
      {messages.length === 0 ? (
        <p className={styles.emptyText}>{t('memberSpace.prayers.empty')}</p>
      ) : (
        <>
          <div className={styles.messageList}>
            {pagination.pageItems.map((msg) => {
              const isAnswered = msg.status === 'answered';
              return (
                <article key={msg.id} className={styles.messageItem}>
                  <div className={styles.messageHeader}>
                    <span className={styles.messageDate}>{String(msg.createdAt || '').slice(0, 16)}</span>
                    <div className={styles.messageActions}>
                      <span className={isAnswered ? styles.messageBadgeAnswered : styles.messageBadge}>
                        {isAnswered ? t('memberSpace.prayers.statusAnswered') : t('memberSpace.prayers.statusNew')}
                      </span>
                      <button type="button" className={styles.linkBtn} onClick={() => handleToggle(msg.id)}>
                        <MemberSpaceIcon name="verified" size={13} />
                        <span>{isAnswered ? t('memberSpace.prayers.markPrayingBtn') : t('memberSpace.prayers.markAnsweredBtn')}</span>
                      </button>
                      <button
                        type="button"
                        className={styles.photoRemoveBtn}
                        aria-label={t('adminSpace.messages.deleteConfirm')}
                        onClick={() => setDeleteTargetId(msg.id)}
                      >
                        <MemberSpaceIcon name="trash" size={13} />
                      </button>
                    </div>
                  </div>
                  <p className={styles.messageBody}>{msg.message}</p>

                  {msg.adminReply && (
                    <div className={styles.adminReplyBlock}>
                      <div className={styles.adminReplyMeta}>
                        <strong>{msg.repliedBy || t('adminSpace.badge')}</strong>
                        {msg.repliedAt && <span>{String(msg.repliedAt).slice(0, 16)}</span>}
                      </div>
                      <p className={styles.adminReplyText}>{msg.adminReply}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            totalItems={pagination.totalItems}
            startItem={pagination.startItem}
            endItem={pagination.endItem}
            onPageChange={pagination.setPage}
          />
        </>
      )}

      <ConfirmDialog
        isOpen={deleteTargetId !== null}
        message={t('adminSpace.messages.deleteConfirm')}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />
    </section>
  );
}
