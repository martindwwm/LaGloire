import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog, Pagination } from '../../components/common';
import { usePagination } from '../../hooks/usePagination';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { AdminMessageCard } from './AdminMessageCard';
import { AdminSearchToolbar } from './AdminSearchToolbar';

export function AdminMessagesTab({
  messages = [],
  highlightedId = null,
  onToggleMessage,
  onReplyMessage,
  onDeleteMessage,
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [replyingId, setReplyingId] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const roleNames = t('membershipModal.roleNames', { returnObjects: true }) || {};
  const filterOptions = [
    { value: 'pending', label: t('adminSpace.messages.filterPending') },
    { value: 'answered', label: t('adminSpace.messages.filterAnswered') },
  ];

  const filtered = messages.filter((m) => {
    const q = query.toLowerCase();
    const matchText =
      !q || m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q) || m.message.toLowerCase().includes(q);
    const matchStatus =
      !statusFilter || (statusFilter === 'answered' ? m.status === 'answered' : m.status !== 'answered');
    return matchText && matchStatus;
  });

  const pagination = usePagination(filtered, 8);

  return (
    <section className={tabStyles.panelCard}>
      <h2 className={tabStyles.panelTitle}>{t('adminSpace.messages.title')}</h2>
      <p className={tabStyles.panelSubtitle}>{t('adminSpace.messages.subtitle')}</p>

      <AdminSearchToolbar
        query={query}
        onQueryChange={(val) => {
          setQuery(val);
          pagination.resetPage();
        }}
        filterValue={statusFilter}
        onFilterChange={(val) => {
          setStatusFilter(val);
          pagination.resetPage();
        }}
        filterOptions={filterOptions}
      />

      <div className={tabStyles.messageList}>
        {pagination.pageItems.length === 0 ? (
          <p className={tabStyles.panelSubtitle}>{t('adminSpace.overview.noMessages')}</p>
        ) : (
          pagination.pageItems.map((m) => (
            <AdminMessageCard
              key={m.id}
              message={m}
              roleNames={roleNames}
              isHighlighted={highlightedId === m.id}
              isReplying={replyingId === m.id}
              onToggleReply={() => setReplyingId((prev) => (prev === m.id ? null : m.id))}
              onToggleStatus={() => onToggleMessage(m.id)}
              onSendReply={(reply) => onReplyMessage(m.id, reply)}
              onRequestDelete={() => setDeleteTargetId(m.id)}
            />
          ))
        )}
      </div>

      <Pagination
        page={pagination.page}
        totalPages={pagination.totalPages}
        totalItems={pagination.totalItems}
        startItem={pagination.startItem}
        endItem={pagination.endItem}
        onPageChange={pagination.setPage}
      />

      <ConfirmDialog
        isOpen={deleteTargetId !== null}
        message={t('adminSpace.messages.deleteConfirm')}
        onConfirm={() => {
          const id = deleteTargetId;
          setDeleteTargetId(null);
          if (id) onDeleteMessage(id);
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </section>
  );
}
