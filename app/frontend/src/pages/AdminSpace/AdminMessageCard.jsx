import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { AdminMessageReplyBox } from './AdminMessageReplyBox';
import adminStyles from './AdminSpace.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

/** Carte individuelle d'une demande d'intercession ou d'un message de contact. */
export function AdminMessageCard({
  message,
  roleNames,
  isHighlighted = false,
  isReplying,
  onToggleReply,
  onToggleStatus,
  onSendReply,
  onRequestDelete,
}) {
  const { t } = useTranslation();
  const isAnswered = message.status === 'answered';

  return (
    <article className={cx(tabStyles.messageItem, isHighlighted && tabStyles.highlightedCard)}>
      {isHighlighted && (
        <span
          className={tabStyles.newFocusCornerDot}
          title={t('adminSpace.notifications.newRequestBadge')}
          aria-label={t('adminSpace.notifications.newRequestBadge')}
        />
      )}
      <div className={tabStyles.messageHeader}>
        <div className={tabStyles.metaInlineRow}>
          <strong>{message.name}</strong>
          {message.memberRole && (
            <span className={adminStyles.badgeMember}>
              {roleNames[message.memberRole] || message.memberRole}
            </span>
          )}
          <span className={tabStyles.messageDate}>· {message.email}</span>
          <span className={tabStyles.messageDate}>· {String(message.createdAt || '').slice(0, 16)}</span>
        </div>
        <div className={tabStyles.messageActions}>
          <span className={isAnswered ? tabStyles.messageBadgeAnswered : tabStyles.messageBadge}>
            {isAnswered ? t('adminSpace.messages.filterAnswered') : t('adminSpace.messages.filterPending')}
          </span>
          <button type="button" className={adminStyles.actionBtn} onClick={onToggleReply}>
            <AdminSpaceIcon name="reply" size={14} />
            <span>{t('adminSpace.messages.replyBtn')}</span>
          </button>
          <button type="button" className={adminStyles.actionBtn} onClick={onToggleStatus}>
            {isAnswered ? t('adminSpace.messages.markPending') : t('adminSpace.messages.markAnswered')}
          </button>
          <button
            type="button"
            className={adminStyles.dangerIconBtn}
            aria-label={t('adminSpace.messages.deleteConfirm')}
            onClick={onRequestDelete}
          >
            <AdminSpaceIcon name="trash" size={14} />
          </button>
        </div>
      </div>

      <p className={tabStyles.messageBody}>{message.message}</p>

      {message.adminReply && (
        <div className={tabStyles.adminReplyBlock}>
          <div className={tabStyles.adminReplyMeta}>
            <strong>{message.repliedBy || t('adminSpace.badge')}</strong>
            {message.repliedAt && <span>{String(message.repliedAt).slice(0, 16)}</span>}
          </div>
          <p className={tabStyles.adminReplyText}>{message.adminReply}</p>
        </div>
      )}

      {isReplying && (
        <AdminMessageReplyBox
          recipientEmail={message.email}
          onSendReply={onSendReply}
          onCancel={onToggleReply}
        />
      )}
    </article>
  );
}
