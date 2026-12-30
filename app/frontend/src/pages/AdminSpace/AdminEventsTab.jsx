import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '../../components/common';
import tabStyles from '../MemberSpace/MemberSpaceTabs.module.css';
import { AdminEventForm } from './AdminEventForm';
import adminStyles from './AdminSpace.module.css';
import { AdminSpaceIcon } from './AdminSpaceIcon';

/** Onglet Agenda & Événements de la console administrateur. */
export function AdminEventsTab({ events = [], members = [], onCreateEvent, onDeleteEvent }) {
  const { t } = useTranslation();
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const roleNames = t('membershipModal.roleNames', { returnObjects: true }) || {};

  const formatAudience = (ev) => {
    if (Array.isArray(ev.targetRoles) && ev.targetRoles.length > 0) {
      return ev.targetRoles.map((r) => roleNames[r] || r).join(', ');
    }
    if (Array.isArray(ev.targetMemberIds) && ev.targetMemberIds.length > 0) {
      return t('adminSpace.events.targetedMembersCount', { count: ev.targetMemberIds.length });
    }
    return t('adminSpace.events.audienceAll');
  };

  return (
    <div className={tabStyles.splitStack}>
      <AdminEventForm members={members} onCreateEvent={onCreateEvent} />

      <section className={tabStyles.panelCard}>
        <h3 className={tabStyles.panelTitle}>{t('adminSpace.events.listTitle')}</h3>
        {events.length === 0 ? (
          <p className={tabStyles.panelSubtitle}>{t('adminSpace.events.empty')}</p>
        ) : (
          <div className={tabStyles.messageList}>
            {events.map((ev) => (
              <article key={ev.id} className={tabStyles.messageItem}>
                <div className={tabStyles.messageHeader}>
                  <div className={tabStyles.metaInlineRow}>
                    <strong>{ev.title}</strong>
                    <span className={adminStyles.badgeMember}>{formatAudience(ev)}</span>
                    {ev.includeInNewsletter && (
                      <span className={ev.newsletterSent ? adminStyles.badgeVerified : adminStyles.badgePending}>
                        {ev.newsletterSent
                          ? t('adminSpace.events.newsletterSentBadge')
                          : t('adminSpace.events.inNewsletterBadge')}
                      </span>
                    )}
                    <span className={tabStyles.messageDate}>
                      · {ev.eventDate} · {ev.location}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={adminStyles.dangerIconBtn}
                    aria-label={t('adminSpace.events.deleteConfirm')}
                    onClick={() => setDeleteTargetId(ev.id)}
                  >
                    <AdminSpaceIcon name="trash" size={14} />
                  </button>
                </div>
                <p className={tabStyles.messageBody}>{ev.description}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        isOpen={deleteTargetId !== null}
        message={t('adminSpace.events.deleteConfirm')}
        onConfirm={() => {
          const id = deleteTargetId;
          setDeleteTargetId(null);
          if (id) onDeleteEvent(id);
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
}
