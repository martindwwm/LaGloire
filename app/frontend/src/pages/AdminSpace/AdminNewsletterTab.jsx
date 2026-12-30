import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog, Pagination } from '../../components/common';
import { usePagination } from '../../hooks/usePagination';
import { downloadCsv } from '../../utils/exportCsv';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { AdminNewsletterComposer } from './AdminNewsletterComposer';
import { AdminNewsletterEventsCard } from './AdminNewsletterEventsCard';
import { AdminNewsletterHistory } from './AdminNewsletterHistory';
import { AdminSearchToolbar } from './AdminSearchToolbar';
import adminStyles from './AdminSpace.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

export function AdminNewsletterTab({
  subscribers = [],
  campaigns = [],
  events = [],
  highlightedEventId = null,
  onToggleSubscriber,
  onDeleteSubscriber,
  onBroadcastNewsletter,
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const activeCount = subscribers.filter((s) => s.subscribed).length;
  const filtered = subscribers.filter(
    (s) => !query || s.email.toLowerCase().includes(query.toLowerCase())
  );
  const pagination = usePagination(filtered, 10);

  const handleExport = () => {
    downloadCsv(
      'newsletter-lagloire.csv',
      ['Email', 'Actif', 'Date inscription'],
      filtered.map((s) => [s.email, s.subscribed ? 'Oui' : 'Non', s.subscribedAt])
    );
  };

  return (
    <div className={tabStyles.splitStack}>
      <AdminNewsletterComposer activeCount={activeCount} onSendBroadcast={onBroadcastNewsletter} />
      <AdminNewsletterEventsCard
        events={events}
        highlightedEventId={highlightedEventId}
        activeSubscribersCount={activeCount}
        onBroadcastEvent={onBroadcastNewsletter}
      />
      <AdminNewsletterHistory campaigns={campaigns} />

      <section className={tabStyles.panelCard}>
        <h2 className={tabStyles.panelTitle}>{t('adminSpace.newsletter.title')}</h2>
        <p className={tabStyles.panelSubtitle}>{t('adminSpace.newsletter.subtitle')}</p>

        <AdminSearchToolbar
          query={query}
          onQueryChange={(val) => {
            setQuery(val);
            pagination.resetPage();
          }}
          onExportCsv={handleExport}
        />

        <div className={tabStyles.tableWrapper}>
          <table className={tabStyles.table}>
            <thead>
              <tr>
                <th>{t('adminSpace.newsletter.colEmail')}</th>
                <th>{t('adminSpace.newsletter.colStatus')}</th>
                <th>{t('adminSpace.newsletter.colDate')}</th>
                <th>{t('adminSpace.newsletter.colActions')}</th>
              </tr>
            </thead>
            <tbody>
              {pagination.pageItems.length === 0 ? (
                <tr>
                  <td colSpan={4}>{t('adminSpace.newsletter.noActiveSubscribers')}</td>
                </tr>
              ) : (
                pagination.pageItems.map((s) => (
                  <tr key={s.id || s.email}>
                    <td><strong>{s.email}</strong></td>
                    <td>
                      <span className={s.subscribed ? adminStyles.badgeVerified : adminStyles.badgePending}>
                        {s.subscribed
                          ? t('adminSpace.newsletter.statusActive')
                          : t('adminSpace.newsletter.statusPaused')}
                      </span>
                    </td>
                    <td className={tabStyles.dateCell}>{String(s.subscribedAt || '').slice(0, 10)}</td>
                    <td>
                      <div className={adminStyles.actionsCell}>
                        <button
                          type="button"
                          className={adminStyles.actionBtn}
                          onClick={() => onToggleSubscriber(s.id)}
                        >
                          {t('adminSpace.newsletter.toggleBtn')}
                        </button>
                        <button
                          type="button"
                          className={adminStyles.dangerIconBtn}
                          aria-label={t('adminSpace.newsletter.deleteConfirm')}
                          onClick={() => setDeleteTargetId(s.id)}
                        >
                          <AdminSpaceIcon name="trash" size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          startItem={pagination.startItem}
          endItem={pagination.endItem}
          onPageChange={pagination.setPage}
        />
      </section>

      <ConfirmDialog
        isOpen={deleteTargetId !== null}
        message={t('adminSpace.newsletter.deleteConfirm')}
        onConfirm={() => {
          const id = deleteTargetId;
          setDeleteTargetId(null);
          if (id) onDeleteSubscriber(id);
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
}
